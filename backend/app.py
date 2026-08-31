from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)

# Database Configuration
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///users.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)

# User Model
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    password = db.Column(db.String(100), nullable=False)
    age = db.Column(db.Integer, nullable=False)
    height = db.Column(db.Float, nullable=False)
    weight = db.Column(db.Float, nullable=False)
    goal_weight = db.Column(db.Float, nullable=False)
    gender = db.Column(db.String(10), nullable=False)
    activity_level = db.Column(db.String(50), nullable=False)
    goal = db.Column(db.String(20), nullable=False)
    security_question = db.Column(db.String(255), nullable=True)  # Add security question
    security_answer = db.Column(db.String(255), nullable=True)  # Add security answer

# Function to calculate daily calorie needs using the Mifflin-St Jeor formula
def calculate_daily_calories(user):
    # Mifflin-St Jeor Equation for Caloric Needs
    if user.gender == "male":
        calories = 10 * user.weight + 6.25 * user.height - 5 * user.age + 5
    else:
        calories = 10 * user.weight + 6.25 * user.height - 5 * user.age - 161
    
    # Adjust calories based on activity level
    activity_multipliers = {
        "sedentary": 1.2,
        "light": 1.375,
        "moderate": 1.55,
        "heavy": 1.725
    }
    calories *= activity_multipliers.get(user.activity_level, 1.2)  # Default to sedentary if no level specified
    return round(calories)

# Signup route to create a new user
@app.route('/signup', methods=['POST'])
def signup():
    data = request.json
    required_fields = ["name", "email", "password", "age", "height", "weight", "goalWeight", "gender", "activityLevel", "goal", "securityQuestion", "securityAnswer"]
    for field in required_fields:
        if not data.get(field):
            return jsonify({"error": f"{field} is required"}), 400
    existing_user = User.query.filter_by(email=data["email"]).first()
    if existing_user:
        return jsonify({"error": "Email already exists"}), 400
    try:
        new_user = User(
            name=data["name"],
            email=data["email"],
            password=data["password"],  
            age=int(data["age"]),
            height=float(data["height"]),
            weight=float(data["weight"]),
            goal_weight=float(data["goalWeight"]),
            gender=data["gender"],
            activity_level=data["activityLevel"],
            goal=data["goal"],
            security_question=data["securityQuestion"],  
            security_answer=data["securityAnswer"],  
        )
    except ValueError as e:
        return jsonify({"error": "Invalid data format, make sure all fields are correct"}), 400
    db.session.add(new_user)
    db.session.commit()
    return jsonify({"message": "User created successfully", "user": {"id": new_user.id, "name": new_user.name}}), 201

# Login route to authenticate a user
@app.route('/login', methods=['POST'])
def login():
    data = request.json
    email = data.get("email")
    password = data.get("password")
    if not email or not password:
        return jsonify({"error": "Email and password are required"}), 400
    
    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({"error": "User not found"}), 404
    if user.password != password:
        return jsonify({"error": "Invalid credentials"}), 401
    
    # Calculate the recommended daily targets
    calories = calculate_daily_calories(user)
    protein = 0.1 * calories  # Assuming 10% of calories from protein
    carbs = 0.5 * calories    # 50% of calories from carbs
    fats = 0.3 * calories     # 30% of calories from fats
    
    # You can also estimate weight loss based on their goal
    estimated_weight_loss = 1.0  # Placeholder for weight loss per week, this can be adjusted
    
    # Return user data along with the calculated targets
    return jsonify({
        "message": "Login successful",
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "activity_level": user.activity_level,
            "goal": user.goal,
            "gender": user.gender,
            "age": user.age,
            "height": user.height,
            "weight": user.weight,
            "goal_weight": user.goal_weight,
            "recommended_daily_targets": {
                "calories": calories,
                "protein": protein,
                "carbs": carbs,
                "fats": fats,
                "estimated_weight_loss": f"{estimated_weight_loss} lb/week"  # Placeholder, can be dynamic
            }
        }
    }), 200

# Route to update user information (e.g., username and password)
@app.route('/update-user', methods=['POST'])
def update_user():
    data = request.json
    current_username = data.get("currentUsername")
    current_password = data.get("currentPassword")
    new_username = data.get("newUsername")
    new_password = data.get("newPassword")

    user = User.query.filter_by(name=current_username).first()
    if not user:
        return jsonify({"error": "User not found"}), 404
    if user.password != current_password:
        return jsonify({"error": "Incorrect password"}), 401
    if new_username:
        user.name = new_username
    if new_password:
        user.password = new_password
    db.session.commit()
    return jsonify({"message": "User information updated successfully!"}), 200

# Forgot Password route to retrieve the security question
@app.route('/forgot-password', methods=['POST'])
def forgot_password():
    data = request.json
    email = data.get("email")
    
    # Find user by email
    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({"error": "User not found"}), 404
    
    return jsonify({"securityQuestion": user.security_question}), 200

# Verify the user's security answer before allowing them to reset their password
@app.route('/verify-security-answer', methods=['POST'])
def verify_security_answer():
    data = request.json
    email = data.get("email")
    security_answer = data.get("securityAnswer")

    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({"error": "User not found"}), 404

    if user.security_answer != security_answer:
        return jsonify({"error": "Incorrect answer"}), 400

    return jsonify({"message": "Answer correct!"}), 200

# Reset Password route to allow the user to change their password
@app.route('/reset-password', methods=['POST'])
def reset_password():
    data = request.json
    email = data.get("email")
    security_answer = data.get("securityAnswer")
    new_password = data.get("newPassword")
    
    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({"error": "User not found"}), 404
    
    if user.security_answer != security_answer:
        return jsonify({"error": "Incorrect answer"}), 400

    # Update password in the database
    user.password = new_password
    db.session.commit()

    return jsonify({"message": "Password reset successful"}), 200

if __name__ == "__main__":
    with app.app_context():
        print("Creating database tables...")
        db.create_all()
        print("Tables created successfully!")
    
    print("Starting Flask server...")
    app.run(debug=True)

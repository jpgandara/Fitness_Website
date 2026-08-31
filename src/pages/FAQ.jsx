import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaDumbbell, FaHeartbeat, FaUtensils, FaUserShield } from "react-icons/fa";

const FAQ = () => {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAnswer = (id) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  const faqSections = [
    {
      title: "Getting Started",
      questions: [
        {
          icon: <FaUserShield className="text-indigo-500 mr-2" />,
          question: "What is ThriveMotion?",
          answer:
            "ThriveMotion is a free fitness and nutrition web app designed for people of all experience levels. You can track your calories, follow beginner-friendly workouts, and get custom recommendations based on your goals.",
        },
        {
          icon: <FaUserShield className="text-indigo-500 mr-2" />,
          question: "How do I create an account on ThriveMotion?",
          answer:
            "Click 'Sign Up' on the homepage and fill in your personal details. The app will personalize your recommendations based on your info.",
        },
      ],
    },
    {
      title: "Workouts & Stretching",
      questions: [
        {
          icon: <FaHeartbeat className="text-red-500 mr-2" />,
          question: "What happens if I skip stretching?",
          answer:
            "Stretching helps warm up your body and prevent injury. That’s why ThriveMotion asks before every workout.",
        },
        {
          icon: <FaDumbbell className="text-blue-500 mr-2" />,
          question: "Can I use dumbbells?",
          answer:
            "Yes! You can toggle dumbbell exercises on or off if you're a beginner. Intermediate and advanced levels include more equipment options.",
        },
        {
          icon: <FaDumbbell className="text-purple-500 mr-2" />,
          question: "Are my workouts saved?",
          answer:
            "Yes! If you click the star icon on a workout, it’ll be saved to your Favorites. You can switch between 'All Workouts' and 'View Favorites' on the Workouts page.",
        },
      ],
    },
    {
      title: "Nutrition & Macros",
      questions: [
        {
          icon: <FaUtensils className="text-yellow-600 mr-2" />,
          question: "What are macros?",
          answer:
            "Macros are short for macronutrients — protein, carbs, and fats. ThriveMotion tracks these along with your daily calories.",
        },
        {
          icon: <FaUtensils className="text-yellow-600 mr-2" />,
          question: "Can I log food that’s not in a database?",
          answer:
            "Yes! You can enter calories, protein, carbs, and fats manually for any meal.",
        },
        {
          icon: <FaUtensils className="text-yellow-600 mr-2" />,
          question: "How does the calorie & macro tracker work?",
          answer:
            "Once you enter your age, weight, height, gender, activity level, and goal, ThriveMotion will recommend daily targets. You can enter meals manually to see your progress.",
        },
      ],
    },
    {
      title: "Account & Settings",
      questions: [
        {
          icon: <FaUserShield className="text-green-600 mr-2" />,
          question: "How do I update my account or goals?",
          answer:
            "Go to the Settings page to update your username or password. You can also change your fitness goals from the Dashboard.",
        },
        
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 p-6 pt-20">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow-md">
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">Frequently Asked Questions</h1>

        {faqSections.map((section, secIdx) => (
          <div key={secIdx} className="mb-10">
            <h2 className="text-2xl font-bold mb-4 text-blue-600">{section.title}</h2>

            {section.questions.map((faq, index) => (
              <div key={index} className="mb-4 border-b pb-4">
                <button
                  onClick={() => toggleAnswer(`${secIdx}-${index}`)}
                  className="flex items-center justify-between w-full text-left font-semibold text-lg focus:outline-none p-3 rounded"
                  style={{ backgroundColor: "#dbeafe", color: "#1e3a8a" }}
                >
                  <span className="flex items-center">{faq.icon}{faq.question}</span>
                  <span>{openIndex === `${secIdx}-${index}` ? "−" : "+"}</span>
                </button>

                {openIndex === `${secIdx}-${index}` && (
                  <p className="mt-2 text-gray-900 text-sm">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        ))}

        <div className="text-center mt-10">
          <p className="text-gray-600 mb-4">Still need help? Reach out to our support team!</p>
          <a
            href="mailto:support@thrivemotion.com"
            className="text-blue-600 underline hover:text-blue-800"
          >
            Contact Support
          </a>

          <div className="mt-6">
            <button
              onClick={() => navigate("/")}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;

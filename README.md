# AI Research Agent

**Developed by: Ansh Vashistha**

An intelligent agent that streamlines the research process. It takes a user query, finds relevant online sources using the Google Search tool, synthesizes the findings into a structured report using the Gemini AI model, and saves it for future reference.

## How It Works

This application provides a seamless and interactive research experience through a simple yet powerful architecture.

### Core Architecture

1.  **Frontend Interface:** The user interface is a responsive single-page application built with **React** and **TypeScript**. It's styled with **Tailwind CSS** for a clean, modern look that works on all devices.
2.  **AI-Powered Core:** When a user submits a query, the application communicates with the **Google Gemini API** (`gemini-2.5-flash` model).
3.  **Dynamic Research:** The Gemini model is equipped with the **Google Search** tool. This allows it to perform real-time web searches to gather the most current and relevant information related to the user's query.
4.  **Intelligent Summarization:** After gathering information from 2-3 credible sources, the model analyzes and synthesizes the content. It's prompted to generate a structured, comprehensive report in a clean JSON format.
5.  **Local Persistence:** All generated reports are saved directly in the browser's **`localStorage`**. This acts as a simple, serverless database, ensuring that your research history is preserved between sessions without needing a backend.

The application is designed to be entirely client-side, making it easy to deploy on static hosting platforms like Vercel or GitHub Pages.

## How to Run It

This is a static web application that can be run directly in a browser or deployed to a web host.

### Prerequisites

*   A modern web browser (Chrome, Firefox, Safari, Edge).
*   A Google Gemini API key.


## Example Results

The agent produces high-quality, structured reports that are easy to read and use.

---

### **Sample Query 1:** `Latest research on AI in education`

#### **Resulting Report:**

*   **Title:** The Transformative Role of AI in Modern Education
*   **Summary:**
    Artificial intelligence is rapidly reshaping the educational landscape by offering personalized learning experiences, automating administrative tasks, and providing innovative tools for both teachers and students. AI-driven adaptive learning platforms can tailor curricula to individual student paces and learning styles, ensuring that no one is left behind. Furthermore, AI automates grading and content creation, freeing up valuable time for educators to focus on mentoring and more impactful instructional activities. While the potential is immense, the successful integration of AI in education hinges on addressing critical challenges, including data privacy, algorithmic bias, and ensuring equitable access to technology.
*   **Key Points:**
    *   AI-powered adaptive learning platforms personalize curriculum to individual student needs and speeds.
    *   Automated grading and administrative tools allow teachers to focus more on direct student interaction.
    *   Ethical considerations, including data privacy and algorithmic bias, are critical challenges to overcome.
*   **Sources:**
    *   **Title:** How Artificial Intelligence is Changing Education - Brookings
    *   **URI:** `https://www.brookings.edu/articles/how-artificial-intelligence-is-changing-education/`
    *   **Title:** Artificial Intelligence in Education: The Future is Now - UNESCO
    *   **URI:** `https://www.unesco.org/en/articles/artificial-intelligence-education-future-now`

---

### **Sample Query 2:** `Impact of Mediterranean diet on heart health`

#### **Resulting Report:**

*   **Title:** The Mediterranean Diet: A Proven Strategy for Heart Health
*   **Summary:**
    The Mediterranean diet, rich in plant-based foods, whole grains, legumes, and healthy fats like olive oil, is consistently recognized as a powerful lifestyle choice for promoting cardiovascular health. Extensive research has demonstrated its effectiveness in reducing the risk of heart disease, stroke, and other related conditions. The diet's emphasis on unsaturated fats over saturated fats helps lower LDL ("bad") cholesterol levels, while its high content of antioxidants and anti-inflammatory compounds from fruits, vegetables, and nuts protects blood vessels and reduces blood pressure. Unlike restrictive short-term diets, it is a sustainable and enjoyable eating pattern that supports long-term well-being.
*   **Key Points:**
    *   Emphasizes consumption of plant-based foods, healthy fats (olive oil), and lean protein (fish).
    *   Numerous studies confirm its role in significantly lowering LDL cholesterol and blood pressure.
    *   It is considered a sustainable, long-term dietary pattern rather than a temporary, restrictive diet.
*   **Sources:**
    *   **Title:** Mediterranean Diet for Heart Health - Mayo Clinic
    *   **URI:** `https://www.mayoclinic.org/healthy-lifestyle/nutrition-and-healthy-eating/in-depth/mediterranean-diet/art-20047801`
    *   **Title:** The Mediterranean Diet - American Heart Association
    *   **URI:** `https://www.heart.org/en/healthy-living/healthy-eating/eat-smart/nutrition-basics/mediterranean-diet`

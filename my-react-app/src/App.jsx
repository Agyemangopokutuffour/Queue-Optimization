 import React, { useState } from "react";
 import "./App.css"; // Assume a separate CSS file for styling

 // Slide component for individual slides
 const Slide = ({ title, content, image }) => (
   <div className="slide">
     {image && <img src={image} alt={title} className="slide-image" />}
     <h2 className="slide-title">{title}</h2>
     <div className="slide-content">{content}</div>
   </div>
 );

 // Main Presentation App
 const App = () => {
   const [currentSlide, setCurrentSlide] = useState(0);

   const slides = [
     {
       title:
         "Next-Generation Healthcare Access: AI-Enabled Symptom Triage & Queue Optimization",
       content: (
         <>
           <p>Presented by: [Agyemang Opoku Tuffour]</p>
           <p>Date: [1/15/2026]</p>
           <p>
             A revolutionary AI-powered system to streamline hospital visits,
             reduce waiting times, and enhance patient care.
           </p>
         </>
       ),
       image:
         "https://media.istockphoto.com/id/1468497267/photo/portrait-diversity-and-happy-team-of-doctors-with-teamwork-excited-positive-and-proud-in-a.jpg?s=612x612&w=0&k=20&c=F4VvsX0dsKpcc3gAK8r6XBWQz090_aKZaUPv7ARknws=", // Replace with a professional healthcare image URL
     },
     {
       title: "The Problem: Inefficient Hospital Queues",
       content: (
         <ul>
           <li>
             Patients with minor or routine health issues face long waiting
             times in queues, leading to exhaustion and delays.
           </li>
           <li>
             Doctors spend valuable time gathering basic symptom details,
             reducing the number of patients they can attend to daily.
           </li>
           <li>
             Communication gaps: Patients often struggle to explain symptoms
             clearly, causing misunderstandings and wasted time.
           </li>
           <li>
             Overburdened healthcare systems, especially in rural or high-demand
             areas, exacerbate access issues during peaks like flu seasons.
           </li>
           <li>
             Result: Increased patient dissatisfaction, higher dropout rates,
             and potential health risks from delayed care.
           </li>
         </ul>
       ),
       image:
         "https://www.shutterstock.com/image-photo/jakarta-indonesia-dec-16-2024-600nw-2559410803.jpg", // Use an image of crowded hospital waiting room
     },
     {
       title: "Key Statistics Highlighting the Issue",
       content: (
         <ul>
           <li>
             Average ER wait times: 30-60 minutes just for initial intake
             (source: Healthcare studies).
           </li>
           <li>
             Up to 20-30% of visits are for minor conditions that could be
             handled remotely or with quick advice.
           </li>
           <li>
             Patient exhaustion: Repeating symptoms multiple times leads to
             frustration and incomplete information sharing.
           </li>
           <li>
             Doctor efficiency: Time spent on basics could be redirected to
             complex cases, potentially serving 20-50% more patients.
           </li>
         </ul>
       ),
       image:
         "https://t4.ftcdn.net/jpg/02/29/34/13/360_F_229341330_Pspea4Z5KoRulBPuglEVhG472w6Xta08.jpg", // Replace with a chart image or embed a simple chart component
     },
     {
       title: "Our Solution: AI-Powered Smart Triage System",
       content: (
         <>
           <p>
             An intuitive mobile/web app that uses AI to pre-assess symptoms,
             triage cases, and prepare data for doctors.
           </p>
           <ul>
             <li>
               Patients input symptoms via text, voice, or photos for quick
               analysis.
             </li>
             <li>
               AI provides advice for minor issues (e.g., "Sore throat? Try
               Vitamin C") or escalates to doctors with pre-filled reports.
             </li>
             <li>
               For non-urgent cases: Direct e-prescriptions to pharmacies
               without in-person visits.
             </li>
             <li>
               Integration with hospital systems for seamless queue management
               and real-time updates.
             </li>
           </ul>
         </>
       ),
       image:
         "https://thumbs.dreamstime.com/b/medical-app-operating-room-d-rendering-healthcare-hospital-interior-194955203.jpg", // App screenshot or flowchart
     },
     {
       title: "How It Works: Step-by-Step",
       content: (
         <ol>
           <li>
             Patient opens the app and describes symptoms (e.g., via chatbot or
             form).
           </li>
           <li>
             AI analyzes input using NLP and ML models, categorizing as minor,
             moderate, or severe.
           </li>
           <li>
             For minor: AI suggests remedies/advice with disclaimers; option to
             self-resolve.
           </li>
           <li>
             For moderate/severe: Generates summary report; schedules priority
             queue slot or video consult.
           </li>
           <li>
             Doctor receives pre-populated data; prescribes if needed, with
             auto-send to pharmacy.
           </li>
           <li>
             Follow-up: AI tracks progress with reminders and escalates if
             symptoms worsen.
           </li>
         </ol>
       ),
       image:
         "https://media.istockphoto.com/id/1201164576/vector/pediatrician-child-diseases-isometric-flowchart.jpg?s=612x612&w=0&k=20&c=yamh-r6MvJG8xgdNSKi3LiwaP-7YtZ0bA8xXH7HfCmI=", // Flowchart image
     },
     {
       title: "Genuine AI Integration",
       content: (
         <ul>
           <li>
             Multimodal AI: Processes text, voice (for tone/fatigue detection),
             images (e.g., rashes), and wearable data (e.g., heart rate).
           </li>
           <li>
             Machine Learning Models: Trained on validated medical datasets
             (e.g., CDC guidelines, anonymized EHRs) for accurate triage.
           </li>
           <li>
             Explainable AI: Provides reasoning for suggestions (e.g., "Based on
             your symptoms matching common cold patterns...").
           </li>
           <li>
             Continuous Learning: Improves over time with user feedback and
             anonymized data, ensuring "genuine intelligence."
           </li>
           <li>
             Safety First: Always errs on caution, recommending professional
             care for ambiguities.
           </li>
         </ul>
       ),
       image:
         "https://www.telecomreviewafrica.com/wp-content/uploads/2023/08/Fusing_Human_Brain_Cells_With_Chips_for_Advanced_AI.jpg", // AI brain or tech diagram
     },
     {
       title: "Benefits for Stakeholders",
       content: (
         <ul>
           <li>
             <strong>Patients:</strong> Reduced wait times, less exhaustion,
             accessible advice 24/7, personalized care.
           </li>
           <li>
             <strong>Doctors:</strong> Pre-prepared data for faster
             consultations, focus on complex cases, higher throughput.
           </li>
           <li>
             <strong>Hospitals:</strong> Optimized queues, lower operational
             costs, better resource allocation, improved satisfaction scores.
           </li>
           <li>
             <strong>Society:</strong> Enhanced healthcare equity, especially in
             underserved areas; potential to handle surges (e.g., pandemics).
           </li>
         </ul>
       ),
       image:
         "https://www.rosemet.com/wp-content/uploads/2024/10/1.IdentifyingKeyStakeholders_UnveilWhoInfluencesYourProject.jpg", // Icons representing stakeholders
     },
     {
       title: "Technical Stack & Implementation",
       content: (
         <ul>
           <li>
             Frontend: React Native for cross-platform app (iOS/Android/Web).
           </li>
           <li>Backend: Node.js/Express or Python/Flask with secure APIs.</li>
           <li>
             AI: TensorFlow/Hugging Face for models; NLP for symptom parsing.
           </li>
           <li>
             Integrations: EHR APIs (e.g., Epic), e-Pharmacy services, wearables
             (e.g., Apple Health).
           </li>
           <li>Security: HIPAA-compliant encryption, consent management.</li>
           <li>Deployment: Cloud-based (AWS/Google Cloud) for scalability.</li>
         </ul>
       ),
       image:
         "https://railsware.com/blog/wp-content/uploads/2018/08/NodeJSAppE-illustration.jpg", // Logos of tech tools
     },
     {
       title: "Challenges & Mitigations",
       content: (
         <ul>
           <li>
             <strong>AI Accuracy:</strong> Use validated models + human
             oversight; regular audits.
           </li>
           <li>
             <strong>Privacy:</strong> Comply with regulations; anonymize data.
           </li>
           <li>
             <strong>Adoption:</strong> User-friendly design, multilingual
             support, pilot testing in clinics.
           </li>
           <li>
             <strong>Legal/Edge Cases:</strong> Built-in emergency detection;
             partner with medical experts for guidelines.
           </li>
         </ul>
       ),
       image:
         "https://media.istockphoto.com/id/1254418573/photo/symbolic-scales-of-the-stones-against-the-sea-pros-and-cons-concept.jpg?s=612x612&w=0&k=20&c=gEh-QMtaEmdPmsmq6aIAc-Gm4PQPvOlI0a6bRqsxlO8=", // Balanced scale image
     },
     {
       title: "Future Plans & Call to Action",
       content: (
         <>
           <p>
             Expand to telemedicine, predictive health analytics, and global
             partnerships.
           </p>
           <p>
             Seeking: Feedback, collaborations with hospitals, or investment for
             MVP development.
           </p>
           <p>Thank you! Questions?</p>
         </>
       ),
       image:
         "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsD11Sx3318Bmo6Ds1uqf0Ybc6OuVkAWy7tQ&s", // Roadmap image
     },
   ];

   const nextSlide = () => {
     if (currentSlide < slides.length - 1) setCurrentSlide(currentSlide + 1);
   };

   const prevSlide = () => {
     if (currentSlide > 0) setCurrentSlide(currentSlide - 1);
   };

   return (
     <div className="presentation-container">
       <Slide {...slides[currentSlide]} />
       <div className="navigation">
         <button onClick={prevSlide} disabled={currentSlide === 0}>
           Previous
         </button>
         <span>
           Slide {currentSlide + 1} of {slides.length}
         </span>
         <button
           onClick={nextSlide}
           disabled={currentSlide === slides.length - 1}
         >
           Next
         </button>
       </div>
     </div>
   );
 };

 export default App;
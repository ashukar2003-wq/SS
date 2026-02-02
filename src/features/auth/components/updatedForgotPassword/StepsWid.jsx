// import React, { useState } from "react";
// import EmailInputForm from "./EmailInputForm";
// import OTPVerification from "./OTPVerification";
// import PasswordForm from "./PasswordForm";

// export default function StepsWid() {
//   const [activeStep, setActiveStep] = useState(1);

//   const steps = [
//     { title: "Your Email", description: "Fill your information" },
//     { title: "OTP", description: "Setup your account" },
//     { title: "Change Password", description: "Verify your details" },
//   ];

//   return (
//     <section className="fixed top-0 left-0 w-full min-h-screen flex justify-center items-start pt-7 bg-transparent z-10">
//       <div className="bg-transparent p-8 rounded-lg shadow-lg max-w-1xl w-full mx-8">
//         {/* Step Indicators */}
//         <div className="relative px-4">
//           <div className="h-2 bg-white/20 absolute top-6 left-10 right-10 rounded-full"></div>
//           <div className="relative flex justify-between px-6">
//             {[1, 2, 3].map((step) => (
//               <div key={step} className="flex flex-col items-center">
//                 <div
//                   className={`w-14 h-14 rounded-full flex items-center justify-center z-10 transition-all duration-500
//                     ${
//                       step < activeStep
//                         ? "bg-gradient-to-r from-green-400 to-emerald-500"
//                         : step === activeStep
//                         ? "bg-gradient-to-r from-blue-400 to-purple-500 scale-110"
//                         : "bg-white/10 text-white/70"
//                     }`}
//                 >
//                   {step < activeStep ? (
//                     <svg
//                       className="w-6 h-6 text-white"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                     </svg>
//                   ) : (
//                     <span className="text-lg text-white">{step}</span>
//                   )}
//                 </div>
//                 <div className="text-center mt-4">
//                   <div className={`font-medium ${step === activeStep ? "text-white text-lg" : step < activeStep ? "text-green-300" : "text-white/70"}`}>
//                     {steps[step - 1].title}
//                   </div>
//                   {step === activeStep && (
//                     <div className="text-xs text-blue-200 mt-1 animate-pulse">
//                       {steps[step - 1].description}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//           <div
//             className="h-2 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 absolute top-6 left-10 rounded-full transition-all duration-500"
//             style={{
//               width: `${((activeStep - 1) / 2) * 100}%`,
//               right: "10%",
//             }}
//           ></div>
//         </div>


//         {/* Step Content */}
//         <div className="mt-12">
//           {activeStep === 1 && <EmailInputForm goToNextStep={() => setActiveStep(2)} />}
//           {activeStep === 2 && <OTPVerification goToNextStep={() => setActiveStep(3)} />}
//           {activeStep === 3 && <PasswordForm />}
//         </div>

        

//       </div>
//     </section>
//   );
// }



import React, { useState } from "react";
import EmailInputForm from "./EmailInputForm";
import OTPVerification from "./OTPVerification";
import PasswordForm from "./PasswordForm";

export default function StepsWid() {
  const [activeStep, setActiveStep] = useState(1);

  const steps = [
    { title: "Your Email", description: "Fill your information" },
    { title: "OTP", description: "Setup your account" },
    { title: "Change Password", description: "Verify your details" },
  ];

  return (
    <section className="fixed top-0 left-0 w-full min-h-screen flex justify-center items-start pt-7 bg-transparent z-10">
      <div className="w-full max-w-2xl mx-8">
        {/* Step Indicators */}
        <div className="relative px-4">
          <div className="h-2 bg-white/20 absolute top-6 left-10 right-10 rounded-full"></div>
          <div className="relative flex justify-between px-6">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex flex-col items-center">
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center z-10 transition-all duration-500
                    ${
                      step < activeStep
                        ? "bg-gradient-to-r from-green-400 to-emerald-500"
                        : step === activeStep
                        ? "bg-gradient-to-r from-blue-400 to-purple-500 scale-110"
                        : "bg-white/10 text-white/70"
                    }`}
                >
                  {step < activeStep ? (
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className="text-lg text-white">{step}</span>
                  )}
                </div>
                <div className="text-center mt-4">
                  <div className={`font-medium ${step === activeStep ? "text-white text-lg" : step < activeStep ? "text-green-300" : "text-white/70"}`}>
                    {steps[step - 1].title}
                  </div>
                  {step === activeStep && (
                    <div className="text-xs text-blue-200 mt-1 animate-pulse">
                      {steps[step - 1].description}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div
            className="h-2 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 absolute top-6 left-10 rounded-full transition-all duration-500"
            style={{
              width: `${((activeStep - 1) / 2) * 100}%`,
              right: "10%",
            }}
          ></div>
        </div>

        {/* Step Content */}
        <div className="mt-12">
          {activeStep === 1 && <EmailInputForm goToNextStep={() => setActiveStep(2)} />}
          {activeStep === 2 && <OTPVerification goToNextStep={() => setActiveStep(3)} />}
          {activeStep === 3 && <PasswordForm />}
        </div>
      </div>
    </section>
  );
}

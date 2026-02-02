import React, { useEffect, useRef, useState } from "react";

const OTPVerification = ({ goToNextStep }) => {
  const [time, setTime] = useState(300); // 5 minutes
  const [firstInputTyped, setFirstInputTyped] = useState(false);
  const [otp, setOtp] = useState(Array(6).fill(""));
  const inputsRef = useRef([]);

  // Countdown timer
  useEffect(() => {
    if (time <= 0) return;
    const timer = setInterval(() => setTime((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [time]);

  const handleChange = (e, index) => {
    const val = e.target.value.replace(/[^0-9]/g, "");

    if (!firstInputTyped && val) {
      setFirstInputTyped(true);
      const newOtp = Array(6).fill("");
      newOtp[0] = val;
      setOtp(newOtp);
      inputsRef.current[1]?.focus();
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);

    if (val && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault(); // disable paste
  };

  const handleResend = () => {
    alert("OTP resent!");
    setOtp(Array(6).fill(""));
    inputsRef.current[0]?.focus();
    setTime(300);
    setFirstInputTyped(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const isComplete = otp.every((digit) => digit.trim() !== "");
    if (isComplete) {
      console.log("OTP verified:", otp.join(""));
      goToNextStep(); // ✅ Move to next step
    } else {
      alert("Please enter complete OTP");
    }
  };

  const formattedTime = `${String(Math.floor(time / 60)).padStart(2, "0")}:${String(
    time % 60
  ).padStart(2, "0")}`;

  return (
    <div className="flex items-center justify-center max-h-screen bg-transparent">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-4 text-white">Enter OTP</h2>

        <p className="text-center text-sm text-white/80 mb-4">
          OTP expires in:{" "}
          <span className={`font-semibold ${time <= 0 ? "text-red-400" : ""}`}>
            {time > 0 ? formattedTime : "Expired"}
          </span>
        </p>

        {time <= 0 && (
          <div className="text-center mb-6">
            <button
              onClick={handleResend}
              className="text-white font-medium hover:underline"
            >
              Resend OTP
            </button>
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="flex justify-between gap-2">
            {otp.map((digit, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                inputMode="numeric"
                pattern="[0-9]*"
                value={digit}
                ref={(el) => (inputsRef.current[index] = el)}
                onChange={(e) => handleChange(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPaste={handlePaste}
                className="w-12 h-12 text-center bg-white/30 text-white border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm"
              />
            ))}
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-gradient-to-r from-green-700 to-green-500 text-white rounded-md hover:from-green-600 hover:to-green-700 transition flex items-center justify-center"
          >
            Verify OTP
          </button>
        </form>
      </div>
    </div>
  );
};

export default OTPVerification;
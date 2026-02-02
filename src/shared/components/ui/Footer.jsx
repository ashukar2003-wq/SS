import React from 'react';

const App = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-0 space-y-6">
      {/* Content above the footer */}
      

      {/* Footer inside the card */}
      <div className="border-t px-6 py-3 text-sm text-gray-700 flex justify-between items-center rounded-b-2xl">
        {/* Left: Copyright */}
        <div>
          © 2017-2018{" "}
          <a
            href="https://subudhitechno.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 font-semibold hover:underline"
          >
           
          </a>. All rights reserved.
        </div>

        {/* Right: Version */}
        <div className="text-gray-600">Version 1.0.0</div>
      </div>
    </div>
  );
};

export default App;

// import React from "react";

// const SectionHeader = ({ title, rightContent }) => {
//   return (
//     <div className="bg-gradient-to-b from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 shadow-lg rounded-xl px-4 py-2 border border-gray-200 dark:border-gray-700 relative overflow-hidden mb-6">
//       <div className="flex justify-between items-center">
//         <h1 className="text-2xl font-bold text-indigo-600">{title}</h1>
//         {rightContent && <div>{rightContent}</div>}
//       </div>
//     </div>
//   );
// };

// export default SectionHeader;


import React from "react";

const SectionHeader = ({ title, rightContent }) => {
  return (
    <div className="bg-white shadow-lg rounded-xl px-4 py-2 border border-gray-200 relative overflow-hidden mb-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-600">{title}</h1>
        {rightContent && <div>{rightContent}</div>}
      </div>
    </div>
  );
};

export default SectionHeader;


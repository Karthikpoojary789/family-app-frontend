import React from 'react';

function Loader() {
  return (
    <div className="flex justify-center py-10">
      <div className="h-6 w-6 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default Loader;


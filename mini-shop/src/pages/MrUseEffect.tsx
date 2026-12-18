import { useEffect, useState } from "react";

export default function MrUseEffect() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count changed:", count);
    console.log("BLA BLA");
    // do more stuff here, like fetching data or updating the DOM
  }, [count]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">MrUseEffect</h1>
      <p>Count: {count}</p>
      <button
        type="button"
        className="rounded-md bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>
    </div>
  );
}

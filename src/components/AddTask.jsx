export default function AddTask() {
  return (
    <div className="flex tem-center gap-4">
      <input type="text" className="w-64 px-2 py-1 rounded-sm bg-stone-200" />
      <button className="text-stone-700 hover:text-stone-950 bg-stone-300 hover:bg-stone-500 rounded-md px-2 py-1">
        {" "}
        Add
      </button>
    </div>
  );
}

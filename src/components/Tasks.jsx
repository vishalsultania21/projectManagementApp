import AddTask from "./AddTask";

export default function Tasks() {
  return (
    <section>
      <h2 className="text-2xl font-bold text-stone-700 my-2"> Add Task</h2>
      <AddTask />
      <p className="text-stone-400 mb-100">
        this project does not have any tasks yet.
      </p>
      <ul></ul>
    </section>
  );
}

import { useRef } from "react";
import Input from "./Input";
import Modal from "./Modal";
export default function NewProject({ onAddingProject, onCancelProject }) {
  const modalRef = useRef();
  const titleRef = useRef();
  const descriptionRef = useRef();
  const dueDateRef = useRef();
  function onAdd() {
    const titleValue = titleRef.current.value;
    const descriptionValue = descriptionRef.current.value;
    const dueDateValue = dueDateRef.current.value;
    if (
      titleValue.trim() === "" ||
      descriptionValue.trim() === "" ||
      dueDateValue.trim() === ""
    ) {
      modalRef.current.open();
      return;
    }
    onAddingProject({
      title: titleValue,
      description: descriptionValue,
      dueDate: dueDateValue,
    });
    titleRef.current.value = "";
    descriptionRef.current.value = "";
    dueDateRef.current.value = "";
  }
  return (
    <>
      <Modal ref={modalRef} buttonCaption="close">
        <h2 className="font-bold text-xl text-stone-500 my-4">Invalid Input</h2>
        <p className="text-stone-400 mb-4">u forget to input a value</p>
        <p className="text-stone-400 mb-4">please enter a valid value</p>
      </Modal>
      <div className="w-[35rem] mt-16 ">
        <menu className="flex items-center justify-end gap-4 my-4">
          <li>
            <button
              onClick={onCancelProject}
              className="text-stone-800 hover:text-stone-950"
            >
              cancel
            </button>
          </li>
          <li>
            <button
              onClick={onAdd}
              className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-800"
            >
              save
            </button>
          </li>
        </menu>
        <div>
          <Input type="text" ref={titleRef} lable="Title" />
          <Input ref={descriptionRef} lable="Description" textarea={true} />
          <Input type="date" ref={dueDateRef} lable="Due-Date" />
        </div>
      </div>
    </>
  );
}

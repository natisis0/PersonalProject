import Button from "../../ui/Button";
import Modal from "../../ui/Modal";
import CreateCabinFormV1 from "./CreateCabinFormV1";

function AddCabin() {
  return (
    <div>
      <Modal>
        <Modal.Open opens="cabin-form">
          <Button>Add new cabin</Button>
        </Modal.Open>
        <Modal.Window name="cabin-form">
          <CreateCabinFormV1 />
        </Modal.Window>

        {/* <Modal.Open opens="table">
        <Button>Add new cabin</Button>
      </Modal.Open>
      <Modal.Window name="table">
      <CreateCabinFormV1 />
      </Modal.Window> */}
      </Modal>
    </div>
  );
}

// function AddCabin() {
//   const [isOpenModal, setIsOpenModal] = useState(false);
//   return (
//     <>
//       <Button onClick={() => setIsOpenModal((prev) => !prev)}>
//         Add new cabin
//       </Button>
//       {isOpenModal && (
//         <Modal onClose={() => setIsOpenModal(false)}>
//           <CreateCabinFormV1 onClose={() => setIsOpenModal(false)}/>
//         </Modal>
//       )}
//     </>
//   );
// }

export default AddCabin;

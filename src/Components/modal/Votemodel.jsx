import React, { useState } from "react";
import styles from "./Votemodal.module.scss";
import Modal from "react-modal";
import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai";
import { useSelector, useDispatch } from "react-redux";
import { handleModal } from "./features/modelslice";
import { addVoteToCompetitor, decreaseVote, increaseVote, resetState } from "./features/competitors/competitorsSlice";

const customStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
  },
};

Modal.setAppElement("#root");





const Votemodel = () => {
  const [ModelisOpen, setIsOpen] = useState(false); // Set to true for testing, you can control it later
  const {isOpen} = useSelector((store => store.modal));  
  const {currentCompetitor,  voteCount} = useSelector((store => store.competitor));


  const dispatch = useDispatch();


  const closeModal = () => {
  dispatch(handleModal());  

};

const backgroundStyle = {
  width: "60%",
  height: "400px", // Wuu ka yar yahay sidii hore
  backgroundImage: `linear-gradient(0deg, rgba(41, 174, 101, 0.2), rgba(0, 0, 0, 0) 60%), url('${currentCompetitor?.Photo}')`,
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  backgroundColor: "#f0f0f0",
  borderRadius: "10px",
};

const handleSubmit = (event) => {

  event.preventDefault();
  dispatch(addVoteToCompetitor(currentCompetitor.Id));
  dispatch(resetState());
  closeModal();

}



 
  return (
    <div>


      <Modal
        isOpen={isOpen}
        onRequestClose={closeModal}
        style={customStyles}
        className={styles.modal}
        overlayClassName={styles.overlay}
      >
        <div className={styles.modal_container}>
          <div className={styles.competitor_info}>
            <div style={backgroundStyle}></div>
            <div className={styles.bio}>
              <div className={styles.divider}>
                <label>Name</label>
                <span>{currentCompetitor?.FirstName + " " + currentCompetitor?.LastName}</span>
              </div>
              <div className={styles.divider}>
                <label>State</label>
                <span>{currentCompetitor?.RepresentingState}</span>
              </div>
              <div className={styles.divider}>
                <label>Background Study</label>
                <span>
                 {currentCompetitor?.PersonalBackground}
                </span>
              </div>
              <div className={styles.divider}>
                <label>Study</label>
                <span>
                 {currentCompetitor?.EmploymentorSchool}
                </span>
              </div>
            </div>
          </div>

          <div className={styles.Vote_container}>
            <div className={styles.count_Vote}>
              <span>Purchase Vote</span>
              <div className={styles.vote_controls}>
              <button type="button" className={styles.icon} onClick={() => dispatch(decreaseVote())}>
                  <AiOutlineMinus />
                </button>
                <span>{voteCount}</span>
              <button type="button" className={styles.icon} onClick={() => dispatch(increaseVote())}>
                  <AiOutlinePlus />
                </button>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <span>Pay with Evc Zaad and Sahal</span>
            <input
              type="number"
              name=""
              id=""
              placeholder="Enter Your Number"
            />
            <button type="submit">Vote Now</button>
          </form>
        </div>
      </Modal>
    </div>
  );
};

export default Votemodel;

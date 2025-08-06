import { useDispatch } from "react-redux";
import { handleModal } from "../modal/features/modelslice";
import styles from "./Competitor.module.scss";
import { MdHowToVote } from "react-icons/md";
import { setCurrentCompetitor } from "../modal/features/competitors/competitorsSlice";

const Comppetitor = ({competitor}) => {

  const dispatch = useDispatch();

  const votenow = () => {

  dispatch(handleModal());
  dispatch(setCurrentCompetitor(competitor));
}

const backgroundStyle = {
		width: "100%",
		// height: "500px",
		background: `linear-gradient(0deg,#128b4871,rgba(0,0,0,0) 60%,rgba(0,0,0,0)),url(${competitor.Photo})`,
		backgroundSize: "cover",
		backgroundRepeat: "no-repeat",
	};
  return (
    <div className={styles.Comppetitor} style={backgroundStyle}>
        <div className={styles.info}>
            <span className={styles.name}>{competitor.FirstName + " " + competitor.MiddleName}</span>
            <span className={styles.state}>{competitor.RepresentingState}</span>
            <span className={styles.total}>Total Votes: {competitor.NumberofVotes}</span>
        </div>

        <div className={styles.vote}>
          <MdHowToVote className={styles.Vote_icon} onClick={votenow} />
        </div>
      
    </div>
  )
}

export default Comppetitor

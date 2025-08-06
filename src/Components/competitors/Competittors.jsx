import styles from "./competitors.module.scss";
// import competitors from "../../assets/competitors.json";
import Comppetitor from "../Competitor/Comppetitor";
import { useSelector } from "react-redux";
const Competittors = () => {
  const {competitors} = useSelector((store) => store.competitor);
  return (
    <div className={styles.competitors_container} style={{marginTop:'30px'}}>
    <div className={styles.competitors_header}>
        <span>MisSomali</span>
        <p>Built with React.js — the template is a well-structured, thoughtfully
					componentized Next.js project, giving you a codebase that’s productive
					and enjoyable to work in.</p>
    </div>

    <div className={styles.competitors} style={{marginTop:'30px'}}>

        {
            competitors.map((competitor) => (

                <Comppetitor competitor= {competitor}/>
            ))
        }
    </div>
      
    </div>
  )
}

export default Competittors

import img1 from "../assets/images/img1.jpg"
import img2 from "../assets/images/img2.jpg"
import img3 from "../assets/images/img3.jpg"
import img4 from "../assets/images/img4.jpg"


function Recommanded() {
    return(
        // <!------------------------------Recommended--------------------------->
    <div class="recommended">
        <h1 class="recommended__title">Recommended for you</h1>
        <p>Pick the best fit</p>
        <div class="recommended__container">
            <div class="course-card">
                <img src={img1} alt="img1"/>
                <h3>Python Data Visualization Masterclass</h3>
                <p>Free Code Camp</p>
                <p>4.6★★★★☆</p>
                <p>499 <del>1999</del></p>
            </div>
            <div class="course-card">
                <img src={img2} alt="img2"/>
                <h3>2024 Cyber Security & Ethical Hacking</h3>
                <p>Fathima Siddika</p>
                <p>4.6★★★★☆</p>
                <p>499 <del>1999</del></p>

            </div>
            <div class="course-card">
                <img src={img3} alt="img3"/>
                <h3>Basic to Advance Full Stack Web Development Bootcamp with EMC</h3>
                <p>Agnel John</p>
                <p>4.6★★★★☆</p>
                <p>499 <del>1999</del></p>

            </div>
            <div class="course-card">
                <img src={img4} alt="img4"/>
                <h3>2024 Java Data Structures & Algorithms</h3>
                <p>Dr.Angela Yu</p>
                <p>4.6★★★★☆</p>
                <p>499 <del>1999</del></p>

            </div>
        </div>
    </div>
    )
}

export default Recommanded
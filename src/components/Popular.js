import img5 from "../assets/images/img5.jpg"
import img6 from "../assets/images/img6.jpg"
import img7 from "../assets/images/img7.jpg"
import img8 from "../assets/images/img8.jpg"
import img9 from "../assets/images/img9.jpg"
import img10 from "../assets/images/img10.jpg"
import img11 from "../assets/images/img11.jpg"
import img12 from "../assets/images/img12.jpg"


function Popular() {
    return(
        // <!------------------------------Popular section-------------------->
    <div class="popular">
        <h2 class="popular__title">Most popular</h2>
        <p class="popular__subtitle">Pick the best fit</p>
        <div class="popular__container">
            <div class="course-card">
                <img src={img5} alt="img5"/>
                <h3>Master in Ul/UX Designing with Figma</h3>
                <p>Free code camp</p>
                <p>4.6★★★★☆</p>
                <p>499 <del>1999</del></p>
            </div>

            <div class="course-card">
                <img src={img6} alt="img6"/>
                <h3>Fashion Designer Bootcamp 2024</h3>
                <p>Fathima Siddika</p>
                <p>4.6★★★★☆</p>
                <p>499 <del>1999</del></p>

            </div>
            <div class="course-card">
                <img src={img7} alt="img7"/>
                <h3>Basic to Advance in Drawing </h3>
                <p>Col Steele</p>
                <p>4.6★★★★☆</p>
                <p>499 <del>1999</del></p>

            </div>
            <div class="course-card">
                <img src={img8} alt="img8"/>
                <h3>Basic of E-Commerce Website</h3>
                <p>Dr.Angela Yu</p>
                <p>4.6★★★★☆</p>
                <p>499 <del>1999</del></p>

            </div>
            <div class="course-card">
                <img src={img9} alt="img9"/>
                <h3>Basic to Advance Ethical Hacking 2025</h3>
                <p>Fathima Siddika</p>
                <p>4.6★★★★☆</p>
                <p>499 <del>1999</del></p>

            </div>

            <div class="course-card">
                <img src={img10} alt="img10"/>
                <h3>Statistics for Data Science From Scratch</h3>
                <p>Free Code Camp</p>
                <p>4.6★★★★☆</p>
                <p>499 <del>1999</del></p>

            </div>
            <div class="course-card">
                <img src={img11} alt="img11"/>
                <h3>Business Strategy and Entrepreneurship 2024</h3>
                <p>Kyle pew</p>
                <p>4.6★★★★☆</p>
                <p>499 <del>1999</del></p>

            </div>
            <div class="course-card">
                <img src={img12} alt="img12"/>
                <h3>Graphic Designing</h3>
                <p>Dr.Angela Yu</p>
                <p>4.6★★★★☆</p>
                <p>499 <del>1999</del></p>

            </div>
        </div>
    </div>
    )
}

export default Popular
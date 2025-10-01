import men from "../assets/images/sec-img-nav-dwn.jpg"


function Poster() {
    return(
        // <!------------------------------Men Poster------------------------->
    <div class="poster">
        <img src={men} alt="men"/>
        <div class="poster_title">
            <h1>Become an instructor</h1>
            <p> "Instructors arround the world teach million of learners on the Udemy, 
                We provide the tools and skills to
                teach what you love".</p>
            <button>Start Teaching Today</button>

        </div>

    </div>
    )
}

export default Poster
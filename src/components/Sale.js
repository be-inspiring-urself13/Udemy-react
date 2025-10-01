import flash from "../assets/images/sec-img-nav.jpg"
import logo from "../assets/images/sec-img-nav-up.jpg"



//Sale component
function Sale() {
    return (
        // <!------------------------------Sale Image---------------------------->
        <div className="sale-image">
            <img src={flash} alt="sale-image" />
            <div className="sale-image__offer">
                <h2>Udemy flash sale! 24 hours to save : ) </h2>
                <p>Get top course for just 499$. Just one day to save but a lifetime to Access</p>
            </div>
            <br /><br></br>

            {/* <!-----------------------Sale logo--------------------------------> */}

            <div className="sale-logo">
                <img src={logo} alt="sale-logo" />

            </div>

        </div>

    )
}

export default Sale
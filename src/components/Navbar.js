function Navbar() {
    return (
        // <!---------------------------Nav Bar------------------------------>
        <div className="navbar">
            <div className="navbar__s1">
                {/* <!-------------------Title--------------------------------> */}
                <img src="https://www.udemy.com/staticx/udemy/images/v7/logo-udemy.svg" alt="udemy" width="91" height="34"
                    loading="lazy" />
            </div>

            <div class="navbar__s2">
                {/* <!-------------------Search------------------------------> */}
                <i className="fa-solid fa-magnifying-glass" style={{ color: "#090a0b" }}></i>
                <input placeholder="Search for anything here, Tech, Business,Art ..." />
            </div>

            <div className="navbar__s3">
                {/* <!--------------------Icons-------------------------------> */}
                <p>Courses</p>
                <div className="mylearning">
                    <p>My Learning</p>
                    <div className="mylearning__popup">
                        <p>You didn't purchase anything yet.</p>
                    </div>
                </div>
                <i className="fa-solid fa-heart" style={{ color: "#000000;" }}></i>
                <i className="fa-solid fa-cart-shopping" style={{ color: "#000000;" }}></i>
                <i className="fa-solid fa-bell" style={{ color: "#000000;" }}></i>
            </div>

            <div className="navbar__s3__button">
                <button className="b1">Login</button>
                <button className="b2">Sign up</button>

            </div>

            <div className="navbar__s4">
                <i className="fa-solid fa-bars" style={{ color: "#000000;" }}></i>

            </div>

        </div>
    )
}

export default Navbar
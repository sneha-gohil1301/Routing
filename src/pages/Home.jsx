import React from 'react'

const Home = () => {
    return (
        <div className="container-fluid mt-4">
            <header className="text-center d-flex align-items-center justify-content-center" style={{ backgroundImage: "url('https://plus.unsplash.com/premium_photo-1661758211006-d41106e4be4d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGJ1c2luZXNzfGVufDB8fDB8fHww')", height: "80vh", backgroundSize: "cover", backgroundPosition: "center", position: "relative", color: "white" }}>
        <div style={{position:"absolute",top:0,left:0,width:"100%", height:"100%",backgroundColor:"rgba(0,0,0,0.7)"}}></div>            
            <div className="container postition-relative" style={{zIndex:2,color:"white"}}>
                <div className="row py-lg-5">
                    <div className="col-lg-8 col-md-10 mx-auto">
                        <h1>Manage Project with Ease- Ppromanage</h1>
                        <p className="lead mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia quasi non sunt amet laborum a atque mollitia eius at ex!</p>
                        <a href="" className="btn btn-success me-2">Get started</a>
                        <a href="" className="btn btn-outline-success">Learn More</a>
                    </div>
                </div>
            </div>
            
            </header>

            <section className="py-5">
            <h2 className="mb-4 text-center">Why choose us?</h2>
            <div className="row">
                <div className="col-md-4 mb-3">
                    <div className="card h-100">
                        <div className="card-body text-center">
                            <h5 className="card-title">Quality</h5>
                            <p className="card-text">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Labore, consectetur.</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-3">
                    <div className="card h-100">
                        <div className="card-body text-center">
                            <h5 className="card-title">Reliability</h5>
                            <p className="card-text">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Labore, consectetur.</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-3">
                    <div className="card h-100">
                        <div className="card-body text-center">
                            <h5 className="card-title">Support</h5>
                            <p className="card-text">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Labore, consectetur.</p>
                        </div>
                    </div>
                </div>
            </div>
            </section>


            <section className="text-center py-5 bg-success text-white rounded">
            <h2>Get started Today!</h2>
            <p className="mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus, neque?</p>
            <a href="/register" className="btn btn-light btn-lg">Registor Now</a>
            </section>
        </div>
    )
}

export default Home
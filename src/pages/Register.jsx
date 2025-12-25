import React from 'react'

const Register = () => {
  return (
    <div className="container py-5">
        <div className="row g-5 align-items-start mb-5">
            <div className="col-lg-7">
                <h2 className="fw-bold text-dark mb-3">Manage Project with Ease-{""}<span className="text-success">ProManage</span></h2>
                <p className="text-muted fs-5 mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus culpa quaerat iste nobis animi rem harum cum voluptatibus magni aliquid?</p>
                <p className="text-muted fs-5 mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus culpa quaerat iste nobis animi rem harum cum voluptatibus magni aliquid?</p>
                <p className="text-muted fs-5 mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus culpa quaerat iste nobis animi rem harum cum voluptatibus magni aliquid?</p>
                <p className="text-muted fs-5 mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus culpa quaerat iste nobis animi rem harum cum voluptatibus magni aliquid?</p>
            <div className="d-flex gap-3 mt-5">
                <button className="btn btn-outline-success px-4 py-2">Learn more</button>
                <button className="btn btn-success px-4 py-2">Start Now</button>
            </div>
            </div>
            <div className="col-lg-5 ">
                <div className="p-4 border rounded shadow-sm bg-white">
                    <h4 className="text-center fw-bold mb-4">Registor Now</h4>
                    <form action="">
                        <div className="mb-4">
                            <label htmlFor="form-label fw-semibold">Full Name</label>
                            <input type="text" className="form-control form-control-lg"/>
                        </div>
                        <div className="mb-4">
                            <label htmlFor="form-label fw-semibold">Email</label>
                            <input type="email" className="form-control form-control-lg"/>
                        </div>
                        <div className="mb-4">
                            <label htmlFor="form-label fw-semibold">Phone</label>
                            <input type="number" className="form-control form-control-lg"/>
                        </div>
                        <div className="mb-4">
                            <label htmlFor="form-label fw-semibold">Select Plan</label>
                            <select name="" id="" className="form-select form-select-lg">
                                <option>Free plan</option>
                                <option>Pro plan</option>
                                <option>Enter plan</option>
                            </select>
                        </div>
                        <button className="btn btn-success w-100 py-2 fs-5">Registor Now</button>
                    </form>
                </div>
            </div>
        </div>
        <div className="text-center mb-4">
            <h3 className="fw-bold mb-3">unlock your project Power</h3>
            <p className='text-muted fs-6 mb-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum, reprehenderit?</p>
        </div>
        <div className="row g-4">
            <div className="col-md-3">
                <div className="card h-100 shadow-sm p-2">
                    <img src="https://images.unsplash.com/photo-1758876202980-0a28b744fb24?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fHNtYXJ0JTIwcGxhbnxlbnwwfDB8MHx8fDA%3D" alt="" className="card-img-top" />
                    <div className="card-body">
                        <h6 className="fw-bold mb-1">smart planning</h6>
                        <p className="text-muted small mb-0">Lorem ipsum dolor sit amet.</p>
                    </div>
                </div>
            </div>
             <div className="col-md-3">
                <div className="card h-100 shadow-sm p-2">
                    <img src="https://media.istockphoto.com/id/1022048344/photo/staring-at-the-screen-but-nothings-going-in.webp?a=1&b=1&s=612x612&w=0&k=20&c=iDgWGWIMZfamTHo1uOG5Gd8R2qdIW_jN7GCnSz6Z7Ys=" alt="" className="card-img-top" />
                    <div className="card-body">
                        <h6 className="fw-bold mb-1">creative boreads</h6>
                        <p className="text-muted small mb-0">Lorem ipsum dolor sit amet.</p>
                    </div>
                </div>
            </div>
             <div className="col-md-3">
                <div className="card h-100 shadow-sm p-2">
                    <img src="https://plus.unsplash.com/premium_photo-1677529496297-fd0174d65941?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29sbGFib3JhdGlvbnxlbnwwfDB8MHx8fDA%3D" alt="" className="card-img-top" />
                    <div className="card-body">
                        <h6 className="fw-bold mb-1">collaboration</h6>
                        <p className="text-muted small mb-0">Lorem ipsum dolor sit amet.</p>
                    </div>
                </div>
            </div>
             <div className="col-md-3">
                <div className="card h-100 shadow-sm p-2">
                    <img src="https://plus.unsplash.com/premium_photo-1681466343764-b0a04153bc07?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8QUklMjBzdXBwb3J0fGVufDB8MHwwfHx8MA%3D%3D" alt="" className="card-img-top" />
                    <div className="card-body">
                        <h6 className="fw-bold mb-1">AI support</h6>
                        <p className="text-muted small mb-0">Lorem ipsum dolor sit amet.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Register
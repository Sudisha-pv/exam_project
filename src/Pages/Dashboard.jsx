import React from 'react'
import {
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBCardImage,
  MDBBtn
} from 'mdb-react-ui-kit';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { MDBInput } from 'mdb-react-ui-kit';
import { Link } from 'react-router-dom';




function Dashboard() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <div>
           <h1 style={{textAlign:'center' ,marginTop:'50px', color:'#0a4275'}}>Welcome our Dashboard</h1>
      

<div>

      <div style={{marginTop:'30px',marginLeft:'50px'}} className='row'>
        <div className='col-6'>
          <h3 style={{textAlign:'center'}}>Thank You For Looking</h3>
       <p  style={{fontFamily:'monospace',marginTop:'50px'}}> Between vacations, many daydream about what adventures the next trip holds. You can spend your days switching back and forth from looking at your favorite travel photos to trying to go about your day to day life. But a few friendly reminders that the next adventure is closer than you think can help you put your wanderlust to rest. And one of the best distractions comes with this list of travel quotes. Pick your favorite from the collection below and use it to inspire your next trip!</p>
        </div>
        <div className='col-6'>
          <img style={{height:'300px',width:'450px'}} src="https://theworldtravelguy.com/wp-content/uploads/2021/05/IMG_0942-2-3_540.jpg" alt="" />
        </div>
      </div>
    </div>
 <div style={{textAlign:'center',marginTop:'20px'}}>

 <Button variant="primary" onClick={handleShow}>
       Add Blogs
      </Button> 
      <Button style={{marginLeft:'20px'}} variant="primary" onClick={handleShow}>
       Edit Blogs
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add your Blogs..</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <div className='row'>
          <div className="col-6">
          <label>
                      <input onChange={e=>setProjectDetails({...projectDetails,projectImg:e.target.files[0]})} type="file" style={{display:'none'}} />
                    <img style={{width:'260px',height:'260px'}} src="https://img.freepik.com/free-vector/realistic-travel-horizontal-banner-suitcases-beach-umbrellas-other-attributes-tourism-gathered-together-vector-illustration_1284-81822.jpg?semt=ais_hybrid" alt="" />

                  
                    </label>
                    <p style={{color:'red'}}>only allowed the following file type .jpg,.jpeg,.png</p>
          </div>
          <div className="col-6">
                    <MDBInput label="Name" id="form1" type="text" /> <br />
                  
                    <MDBInput  label="Image link" id="form1" type="text" />

                   
          </div>
        </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleClose}>
          Upload
          </Button>
        </Modal.Footer>
      </Modal>


 </div>


 <div style={{marginTop:'50px',display:'flex',justifyContent:'space-around'}}>
      <MDBCard style={{width:'300px',marginLeft:'30px',boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)', padding: '20px', borderRadius: '8px',}}>
      <MDBCardImage src='https://www.ekeralatourism.net/wp-content/uploads/2018/03/Alleppey.jpg' position='top' alt='...' />
      <MDBCardBody>
        <MDBCardTitle>Tourists come here to picnic at the Mattupetty lake and dam</MDBCardTitle>
        <MDBCardText>
    
        </MDBCardText>
      <Link to='/viewblog'>
      <MDBBtn href='#'>View</MDBBtn></Link>
      </MDBCardBody>
    </MDBCard>

    <MDBCard style={{width:'300px',marginLeft:'30px',boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)', padding: '20px', borderRadius: '8px',}}>
      <MDBCardImage src='https://www.tourmyindia.com/blog//wp-content/uploads/2013/12/Best-Places-to-Visit-near-Taj-Mahal-Agra.jpg' position='top' alt='...' />
      <MDBCardBody>
        <MDBCardTitle>Shimla is a city in Shimla district of the Indian state of Himachal Pradesh</MDBCardTitle>
        <MDBCardText>
         
        </MDBCardText>
        <MDBBtn  href='#'>View</MDBBtn>
      
        
      </MDBCardBody>
    </MDBCard>
    <MDBCard style={{width:'300px',marginLeft:'30px',boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)', padding: '20px', borderRadius: '8px',}}>
      <MDBCardImage src='https://placesinpixel.com/wp-content/uploads/2020/08/udaipur-7.jpg' position='top' alt='...' />
      <MDBCardBody>
        <MDBCardTitle>Udaipur Travel Blog - Fall in Love</MDBCardTitle>
        <MDBCardText>
         
        </MDBCardText>
        <MDBBtn href='#'>View</MDBBtn>
      </MDBCardBody>
    </MDBCard>
      </div> 
      
    </div>
  )
}

export default Dashboard
import React from 'react'
import {
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBCardImage,
  MDBBtn
} from 'mdb-react-ui-kit';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      

      <img style={{height:'550px',width:'1250px',}} src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGdyZWVuJTIwdHJhdmVsfGVufDB8fDB8fHww" alt="" />
     
    {/* <video width="100%" autoplay loop>
      <source src="./220296_small.mp4" type="video/mp4">
    </video> */}
  
      <div style={{marginTop:'300px'}} className="card-img-overlay">
        <div class="card-body text-light">
          <div className=''>
            <h1 style={{fontSize:'50px',textAlign:'center'}} >UNIQUE.CREATIVE.EXTRAORDINARY</h1>
            <h4 style={{textAlign:'center'}} >This is the world travel blog featuring beautiful destinations,new experience, and hidden place around the glob</h4> 
            <div style={{marginLeft:'500px'}} className="btn">
             
             <Link to={'/dashboard'}> <button style={{backgroundColor:'white', color:'#0a4275',width:'200px',height:'50px'}} type="button" class="btn btn-light">View Dashboard</button></Link>
            </div>
           
          </div>
       
        </div>
      </div>
   
 
    

      

      <div style={{marginTop:'50px',display:'flex',justifyContent:'space-around'}}>
      <MDBCard style={{width:'300px',marginLeft:'30px',boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)', padding: '20px', borderRadius: '8px',}}>
      <MDBCardImage src='https://www.ekeralatourism.net/wp-content/uploads/2018/03/Alleppey.jpg' position='top' alt='...' />
      <MDBCardBody>
        <MDBCardTitle>Tourists come here to picnic at the Mattupetty lake and dam</MDBCardTitle>
        <MDBCardText>
    
        </MDBCardText>
        <MDBBtn href='#'>view</MDBBtn>
      </MDBCardBody>
    </MDBCard>

    <MDBCard style={{width:'300px',marginLeft:'30px',boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)', padding: '20px', borderRadius: '8px',}}>
      <MDBCardImage src='https://www.tourmyindia.com/blog//wp-content/uploads/2013/12/Best-Places-to-Visit-near-Taj-Mahal-Agra.jpg' position='top' alt='...' />
      <MDBCardBody>
        <MDBCardTitle>Shimla is a city in Shimla district of the Indian state of Himachal Pradesh</MDBCardTitle>
        <MDBCardText>
         
        </MDBCardText>
        <MDBBtn href='#'>view</MDBBtn>
      </MDBCardBody>
    </MDBCard>
    <MDBCard style={{width:'300px',marginLeft:'30px',boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)', padding: '20px', borderRadius: '8px',}}>
      <MDBCardImage src='https://placesinpixel.com/wp-content/uploads/2020/08/udaipur-7.jpg' position='top' alt='...' />
      <MDBCardBody>
        <MDBCardTitle>Udaipur Travel Blog - Fall in Love</MDBCardTitle>
        <MDBCardText>
         
        </MDBCardText>
        <MDBBtn href='#'>view</MDBBtn>
      </MDBCardBody>
    </MDBCard>
      </div>


<div>
 
    <div>
      <h1 style={{textAlign:'center' ,marginTop:'50px', color:'#0a4275'}}>Features</h1>
      <div style={{marginTop:'30px',marginLeft:'50px'}} className='row'>
        <div className='col-6'>
       <p  style={{fontFamily:'monospace',marginTop:'50px'}}> Between vacations, many daydream about what adventures the next trip holds. You can spend your days switching back and forth from looking at your favorite travel photos to trying to go about your day to day life. But a few friendly reminders that the next adventure is closer than you think can help you put your wanderlust to rest. And one of the best distractions comes with this list of travel quotes. Pick your favorite from the collection below and use it to inspire your next trip!</p>
        </div>
        <div className='col-6'>
          <img style={{height:'300px',width:'450px'}} src="https://practicalwanderlust.com/wp-content/uploads/2019/08/Lia-and-Jeremy-Garcia-Travel-Bloggers-Looking-at-Map.jpg" alt="" />
        </div>
      </div>
    </div>
   

  
    
 
</div>
     
   
    </div>
  )
}

export default Home

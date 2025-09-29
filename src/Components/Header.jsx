import React from 'react'
import {
  MDBContainer,
  MDBNavbar,
  MDBNavbarBrand
} from 'mdb-react-ui-kit';
import { FaBookReader } from "react-icons/fa";
import { MDBBtn } from 'mdb-react-ui-kit';
import { Link } from 'react-router-dom';




import { MDBInput } from 'mdb-react-ui-kit';

function Header() {
  return (
    <div>
       <MDBNavbar style={{ backgroundColor: '#0a4275' }}>
        <MDBContainer fluid>
          <MDBNavbarBrand href='#'>
            
             {/* <FaBookReader style={{backgroundClip:'white',height:'30px'}} />  */}
             <h1 style={{color:'white'}}>🌍Travelling</h1>
          
             <h1 style={{color:'white'}}></h1>

             
          <div style={{display:'flex',justifyContent:'space-between',marginLeft:'800px'}}>
         {/* <Link to={'/login'}> <MDBBtn style={{background:'white',color: '#0a4275'}} >View</MDBBtn></Link> */}
         <MDBInput  style={{backgroundColor:'white', color:'#0a4275'}} label="search..." id="form1" type="text" />
         
          </div>
          </MDBNavbarBrand>
        </MDBContainer>
      </MDBNavbar>
    </div>
  )
}

export default Header
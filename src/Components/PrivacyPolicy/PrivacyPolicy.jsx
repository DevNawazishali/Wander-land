import React from 'react'
import Modal from 'react-bootstrap/Modal';
import { IoCloseSharp } from "react-icons/io5";
import "./PrivacyPolicy.css"
export default function PrivacyPolicy(props) {
    return (
        <div className=''>
            



           




            <Modal
                {...props}
                size="xl"
                aria-labelledby="contained-modal-title-vcenter"
                centered
            >
                
                <Modal.Body>

                <div className='d-flex align-items-center pop_head_phase justify-content-between'>
<h6 className='atm_font mb-0 head_main_pop text-center text-white fw-bold'> Privacy Policy for Wanderlust</h6>
<IoCloseSharp className='model_icon'  onClick={props.onHide} />

                </div>



                <p className='text-start text-white fw-semibold atm_font fs-4    ' >Effective Date: 30th September 2024</p>






                   
                <div>


<h4 className='text-white fw-bold text-white atm_font'>Introduction</h4>
<p className='atm_font text-white'>At Wanderlust, we prioritize your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you interact with our platform and services.</p>
</div>

<h5 className="text-white fw-semibold atm_font">Information We Collect</h5>
<h5 className="text-white fw-semibold atm_font">We collect the following types of information</h5>

<div>


<h4 className='text-white fw-bold text-white atm_font'>Personal Information</h4>
<p className='atm_font text-white'>Includes names, email addresses, and contact details provided when creating an account or using the service.</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>Transaction Information</h4>
<p className='atm_font text-white'> Details of transactions made on our platform, such as blockchain addresses, transaction amounts, and timestamps.
</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>Usage Data</h4>
<p className='atm_font text-white'>  Information about how you interact with our website and services, including IP addresses, browser types, device details, and operating systems.
</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>How We Use Your Information </h4>
<p className='atm_font text-white'> We use the collected data for various purposes, including

</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>Processing Transactions</h4>
<p className='atm_font text-white'>To facilitate and verify transactions conducted on our platform.


</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>Customer Support   </h4>
<p className='atm_font text-white'>To respond to your inquiries and provide assistance.


</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>Improving Services   </h4>
<p className='atm_font text-white'> To analyze user behavior and enhance the functionality and security of our platform.


</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>Communication     </h4>
<p className='atm_font text-white'> To send updates and information related to our services.



</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>Legal Compliance      </h4>
<p className='atm_font text-white'> To comply with legal requirements and respond to regulatory requests.



</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>Data Protection Measures         </h4>
<p className='atm_font text-white'> We implement a range of security measures to protect your personal data, including



</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>Encryption      </h4>
<p className='atm_font text-white'>  Securing data during transmission and storage using encryption technologies.




</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>Access Control      </h4>
<p className='atm_font text-white'>  Limiting access to personal data to authorized personnel only.




</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>Security Audits        </h4>
<p className='atm_font text-white'> Conducting regular security assessments to identify and mitigate potential risks.





</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>Data Retention Period       </h4>
<p className='atm_font text-white'> We retain your personal data only for as long as necessary to fulfill the purposes for which it was collected or as required by legal obligations.






</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>Third-Party Services       </h4>
<p className='atm_font text-white'> This Privacy Policy does not apply to third-party websites, platforms, or services that may be linked through our platform. We encourage you to read the privacy policies of these third parties separately.






</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>Minors      </h4>
<p className='atm_font text-white'> Our services are not intended for individuals under the age of 18, and we do not knowingly collect personal information from minors.







</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>Changes to This Policy     </h4>
<p className='atm_font text-white'>We may update this Privacy Policy from time to time. Changes will be effective immediately upon posting on our website. Your continued use of our services after changes are posted signifies your acceptance of the new terms.







</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>Right to Data Deletion     </h4>
<p className='atm_font text-white'>You have the right to access, correct, or delete your personal data, as well as the right to restrict or object to the processing of your data. To exercise these rights, please contact us at the provided email address.







</p>
</div>
<div>


<h4 className='text-white fw-bold text-white atm_font'>Contact Us   </h4>
<p className='atm_font text-white'>If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at <a href="#" className='text-decoration-none text-white fw-bold'>

    wanderlust@wanderlustcoin.com. </a>
    <br />
    By using our services, you agree to the terms of this Privacy Policy.








</p>
</div>




                </Modal.Body>
                {/* <Modal.Footer>
                    <Button onClick={props.onHide}>Close</Button>
                </Modal.Footer> */}
            </Modal>


        </div>
        
    )
}

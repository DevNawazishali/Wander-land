import React from 'react'

import Modal from 'react-bootstrap/Modal';
import { IoCloseSharp } from "react-icons/io5";


export default function TermCondition(props) {
    return (
        <div className=''>




            <Modal
                {...props}
                size="xl"
                aria-labelledby="contained-modal-title-vcenter"
                centered
            >
                {/* <Modal.Header className='pop_head_stick' >
                    <Modal.Title id="contained-modal-title-vcenter" className='atm_font head_main_pop text-center text-white fw-bold' style={{ fontSize: "32px" }}>
                      
                    </Modal.Title>
                    <IoCloseSharp className='model_icon'  onClick={props.onHide} />
                </Modal.Header> */}
                <Modal.Body>

                <div className='d-flex align-items-center pop_head_phase justify-content-between'>
<h6 className='atm_font mb-0 head_main_pop text-center text-white fw-bold'>  Wanderlust terms and conditions</h6>
<IoCloseSharp className='model_icon'  onClick={props.onHide} />

                </div>



                    <p className='text-start text-white fw-semibold atm_font fs-4    ' >Effective Date: 30th September 2024</p>






                    <div>


                        <h4 className='text-white fw-bold text-white atm_font'>Welcome to Wanderlust</h4>
                        <p className='atm_font text-white'>These Terms and Conditions (“Terms”) form a legally binding agreement between you, whether individually or on behalf of an entity (“you”), and Wanderlust (“the Company,” “we,” “us,” or “our”), based in the Czech Republic. By accessing or using our website (wanderlustcoin.xyz) and related services (collectively, the “Service”), you agree to these Terms. If you do not agree with all of these Terms, please do not use our Service.
                        </p>
                    </div>



                    <div>


                        <h4 className='text-white fw-bold text-white atm_font'>Overview of Services</h4>
                        <p className='atm_font text-white'>Wanderlust offers a platform centered around our unique cryptocurrency token, facilitating user interactions and transactions. While inspired by popular cultural trends in digital currencies, Wanderlust operates independently from other token projects.</p>
                    </div>
                    <div>


                        <h4 className='text-white fw-bold text-white atm_font'>Acknowledgment of Risk</h4>
                        <p className='atm_font text-white'> Engaging with cryptocurrencies involves significant risk due to market volatility. By using our Service, you acknowledge and accept the potential risks, including the possibility of losing your investment. The Company is not liable for any investment decisions you make.
                        </p>
                    </div>
                    <div>


                        <h4 className='text-white fw-bold text-white atm_font'>User Responsibilities </h4>
                        <p className='atm_font text-white'>  To use our Service, you must comply with the following guidelines:
                        </p>
                    </div>
                    <div>


                        <h4 className='text-white fw-bold text-white atm_font'>Legal Compliance: </h4>
                        <p className='atm_font text-white'> Ensure that your activities on our platform are lawful.

                        </p>
                    </div>
                    <div>


                        <h4 className='text-white fw-bold text-white atm_font'>Security:</h4>
                        <p className='atm_font text-white'>Do not attempt to bypass or breach security measures.



                        </p>
                    </div>
                    <div>


                        <h4 className='text-white fw-bold text-white atm_font'>Integrity:   </h4>
                        <p className='atm_font text-white'>Avoid any actions that disrupt or manipulate the Service’s operations.



                        </p>
                    </div>
                    <div>


                        <h4 className='text-white fw-bold text-white atm_font'>Prohibited Activities:       </h4>
                        <p className='atm_font text-white'>  Do not use our platform for illegal purposes, including money laundering or terrorism financing.



                        </p>
                    </div>
                    <div>


                        <h4 className='text-white fw-bold text-white atm_font'>Disclaimer of Warranties       </h4>
                        <p className='atm_font text-white'> Our Service is provided “AS IS” and “AS AVAILABLE.” We disclaim all warranties, express or implied, including but not limited to implied warranties of merchantability and fitness for a particular purpose. We do not guarantee that the Service will be uninterrupted or error-free.





                        </p>
                    </div>
                    <div>


                        <h4 className='text-white fw-bold text-white atm_font'>Transactions         </h4>
                        <p className='atm_font text-white'> All transactions made on the platform are final and cannot be reversed or refunded unless expressly stated otherwise.



                        </p>
                    </div>
                    <div>


                        <h4 className='text-white fw-bold text-white atm_font'>Limitation of Liability        </h4>
                        <p className='atm_font text-white'> To the maximum extent permitted by law, Wanderlust is not liable for any indirect, incidental, special, punitive, or consequential damages, including loss of profits or data, arising from your use of the Service, even if we have been advised of the possibility of such damages.



                        </p>
                    </div>
                    <div>


                        <h4 className='text-white fw-bold text-white atm_font'>Intellectual Property        </h4>
                        <p className='atm_font text-white'> All content and materials on the Service, excluding user-provided content, are the exclusive property of Wanderlust and its licensors. Unauthorized use of any materials on the Service may violate copyright, trademark, and other laws.



                        </p>
                    </div>
                    <div>


                        <h4 className='text-white fw-bold text-white atm_font'>Privacy Practices       </h4>
                        <p className='atm_font text-white'>  Your privacy is important to us. Our Privacy Policy, which is incorporated into these Terms, details how we collect, use, and protect your personal information. By using our Service, you consent to these practices.




                        </p>
                    </div>
                    <div>


                        <h4 className='text-white fw-bold text-white atm_font'>Changes to the Terms       </h4>
                        <p className='atm_font text-white'>We may update these Terms from time to time. Any changes will be effective immediately upon posting on our website. Your continued use of the Service after changes are posted constitutes your acceptance of the new Terms.






                        </p>
                    </div>
                    <div>


                        <h4 className='text-white fw-bold text-white atm_font'>Termination of Access     </h4>
                        <p className='atm_font text-white'>We reserve the right to suspend or terminate your access to the Service at our discretion, without prior notice, for any reason, including breach of these Terms.






                        </p>
                    </div>
                    <div>


                        <h4 className='text-white fw-bold text-white atm_font'>Governing Law     </h4>
                        <p className='atm_font text-white'>These Terms are governed by and construed in accordance with the laws of the Czech Republic, without regard to its conflict of law principles.






                        </p>
                    </div>
                    <div>


                        <h4 className='text-white fw-bold text-white atm_font'>Contact Us      </h4>
                        <p className='atm_font text-white'>
                            If you have any questions or concerns regarding these Terms, please contact us at
                            <a href="" className='text-decoration-none text-white fw-bold'>


                                wanderlust@wanderlustcoin.com.
                            </a>


<br />

                            By using our Service, you agree to these Terms and Conditions.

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

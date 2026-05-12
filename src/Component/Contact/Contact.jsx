
import "./Contact.css"

function Contact() {
    
  return (
       <div id="contact">
        <form  action="https://formspree.io/f/mzdoynkz" method="POST">
        <span className="contacttitle">Contact Us Page</span>
            <div className="list">
                <label htmlFor="name1">UserName</label>
                <input type="text" name="username" id="name1" required/>
            </div>
            <div className="list">
                <label htmlFor="mail">Email</label>
                <input type="text" name="mail" id="mail" required/>
            </div>
            <div className="list">
                    <label htmlFor="mess">Message</label>
                <textarea name="message"  id="mess"></textarea>
            </div>
            <button id="contactbtn">Submit</button>
        </form>
    </div>
  )
}

export default Contact
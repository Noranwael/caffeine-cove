 
 
 ", price:"$12.99"}
 ];
 
 let menuHTML = <div class="row">;
 menuItems.forEach(item => {
   menuHTML += `<div class="col">
     <div class="item">
       <img src="${item.img}" alt="${item.name}">
       <div class="details">
         <h3>${item.name}</h3>
         <p>${item.desc}</p>
       </div>
       <div class="price"><p class="text-primary">${item.price}</p></div>
     </div>
   </div>`;
 });
 menuHTML += </div>;
 
 createSection(
   "menu",
   '<span class="text-primary">Set Menu</span><h2>OUR POPULAR MENU</h2>',
   menuHTML
 );
 
 // ===== Testimonials Section =====
 const testimonials = [
   {img:"person1.jpg", name:"Mohamed Ramdan", text:"Caffeine Cove never disappoints! The coffee is always fresh, rich, and perfectly brewed."},
   {img:"person2.jpg", name:"Islam Mohamed", text:"The baristas are super friendly, and the lattes are simply divine. Highly recommended!"},
   {img:"person3.jpg", name:"Mostafa Ashraf", text:"I appreciate that Caffeine Cove sources ethical, high-quality beans. The coffee is smooth and flavorful."}
 ];
 
 let testimonialsHTML = <div class="row">;
 testimonials.forEach(t => {
   testimonialsHTML += `<div class="item">
     <img src="${t.img}" alt="${t.name}">
     <h3>${t.name}</h3>
     <p>${t.text}</p>
   </div>`;
 });
 testimonialsHTML += </div>;
 
 createSection("testimonials","<h2>WHAT OUR CLIENTS SAY</h2>", testimonialsHTML);
 
 // ===== Contact Section =====
 createSection("contact",
   '<span class="text-primary">What Happens Here</span><h2>RESERVATION AREA</h2>',
   `<div class="row">
     <div class="map">
       <iframe src="https://www.google.com/maps/embed?pb=!1m18..." width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
     </div>
     <div class="contact-content">
       <h3>Book a Table</h3>
       <form>
         <input type="text" name="name" placeholder="your name">
         <input type="email" name="email" placeholder="your email">
         <input type="number" name="persons" placeholder="persons">
         <input type="date" name="date">
         <input type="time" name="time">
         <textarea name="message" rows="6" placeholder="your message"></textarea>
         <button type="submit" class="btn-submit">Book a Table</button>
       </form>
     </div>
   </div>`
 );
 
 // ===== Footer Section =====
 createSection("footer","",`
 <div class="footer-top">
   <div class="row">
     <div class="col">
       <h3>About Info</h3>
       <p>This is the perfect place to find a cozy spot to sip coffee.</p>
       <ul>
         <li><i class="fa-solid fa-location-dot"></i>Giza, Egypt</li>
         <li><i class="fa-solid fa-envelope"></i>contact@mohamedelkashef.com</li>
         <li><i class="fa-solid fa-phone"></i>0123456789</li>
       </ul>
     </div>
     <div class="col">
       <h3>Quick Links</h3>
       <ul>
         <li><a href="#home">Home</a></li>
         <li><a href="#about">About</a></li>
         <li><a href="#menu">Menu</a></li>
         <li><a href="#testimonials">Testimonials</a></li>
         <li><a href="#contact">Contact</a></li>
       </ul>
     </div>
     <div class="col">
       <h3>Follow Us</h3>
       <ul>
         <li><a href="#"><i class="fa-brands fa-facebook-f"></i>Facebook</a></li>
         <li><a href="#"><i class="fa-brands fa-twitter"></i>Twitter</a></li>
         <li><a href="#"><i class="fa-brands fa-youtube"></i>Youtube</a></li>
         <li><a href="#"><i class="fa-brands fa-instagram"></i>Instagram</a></li>
         <li><a href="#"><i class="fa-brands fa-pinterest"></i>Pinterest</a></li>
       </ul>
     </div>
   </div>
 </div>
 <div class="copyright">
   <p>&copy; All rights reserved | Made by <strong><a href="#">Noran Wael</a></strong></p>
 </div>
 `);
 
 // ===== Show Home by default =====
 showSection("home");
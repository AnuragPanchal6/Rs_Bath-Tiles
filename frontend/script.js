
  // function openForm() {
  //   document.getElementById("popup").style.display = "flex";
  // }

  // function closeForm() {
  //   document.getElementById("popup").style.display = "none";
  // }

  // document.getElementById("enquiryForm").addEventListener("submit", async function (e) {
  //   e.preventDefault();

  //   const formData = {
  //     name: this.name.value,
  //     phone: this.phone.value,
  //     email: this.email.value,
  //     enquiryType: this.enquiryType.value,
  //     product: this.product.value,
  //     message: this.message.value
  //   };

  
  //   const apiURL = `http://${window.location.hostname}:5000/api/enquiry`;

  //   try {
  //     const res = await fetch(apiURL, {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify(formData)
  //     });

  //     const data = await res.json();

  //     if (data.success) {
  //       alert("Enquiry sent successfully!");
  //       window.open(data.whatsappLink, "_blank");
  //       this.reset();
  //       closeForm();
  //     } else {
  //       alert("Something went wrong: " + (data.msg || "Please try again"));
  //     }

  //   } catch (err) {
  //     alert("Server not reachable. Make sure backend is running.");
  //     console.error(err);
  //   }
  // });
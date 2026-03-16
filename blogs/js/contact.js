function sendMail() {
	var params = {
		name: document.getElementById("name").value,
		email: document.getElementById("email").value,
		phone: document.getElementById("phone").value,
	};

	const serviceID = "service_34wvy4t";
	const templateID = "template_n1n59sd";

	emailjs.send(serviceID, templateID, params).then((res) => {
		document.getElementById("name").value = "";
		document.getElementById("email").value = "";
		document.getElementById("phone").value = "";
		console.log(res);
		alert("Your Message Sent Succefully");
	})
	.catch((err) => console.log(err));

}
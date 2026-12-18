import { comparaPassword, ValidateEmail, ValidatePassword } from "./FormValidateion";
const URL = "http://localhost:8000";
export async function RegisterController({request}){
    try {
      const formRequest = await request.formData();
      const email = formRequest.get("email");
      const password = formRequest.get("password");
      const comPassword = formRequest.get("password_match");
      const formErrors = {};
      const validEmail = ValidateEmail(email);
      const validPassword = ValidatePassword(password);
      const validCOmpare = comparaPassword(password, comPassword);
      if (validEmail) {
        formErrors.email = validEmail;
      }
      if (validPassword) {
        formErrors.password = validPassword;
      }
      if (validCOmpare) {
        formErrors.compare = validCOmpare;
      }
      if (Object.keys(formErrors).length > 0) {
        return {
          formErrors,
        };
      }
      // sending the request if no error
      let data = {
        email,
        password,
        comPassword
      }
    
     const userRequest = await fetch(`${URL}/register`, {
       method: "POST",
       body: JSON.stringify(data),
       headers: { "content-type": "application/json" },
     });
    
     if (userRequest.status === 409) {
       formErrors.email = "Email has been used";
         return {
           formErrors,
         };
     }
     if(!userRequest.ok){
      throw new Error("something went wrong")
     }
      const response = await userRequest.json();
    if(response.sent){
      return response;
    }
    } catch (error) {
      console.log(error)
    }
}
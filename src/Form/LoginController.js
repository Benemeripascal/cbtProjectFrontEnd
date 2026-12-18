import { ValidateEmail } from "./FormValidateion";

const URL = "http://localhost:8000";
async function LoginController({request}) {
    try {
        const formRequest = await request.formData();
        const email = formRequest.get("email");
        const password = formRequest.get("password");
        const validEmail = ValidateEmail(email)
        const formErrors = {}
        if(typeof email.trim() !== "string" || typeof password.trim() !== "string"){
            formErrors.message = "incorrect username or password";
        }
        if(validEmail){
            formErrors.message = "incorrect username or password";
        }
        if(Object.keys(formErrors).length > 0){
            return {formErrors};
        }

        // sendin the request
        let data = {email, password}
        const userRequest = await fetch(`${URL}/user/login`, {
          method: "POST",
          body: JSON.stringify(data),
          headers: { "content-type": "application/json" },
          credentials: "include",
        });
        const response = await userRequest.json()

        if(!userRequest.ok){
           return {
             error: {
               login: response.message
             },
           };
        }


    return {
        success:true,
        user:{...response}
    }
    } catch (error) {
        
    }   
 
}

export default LoginController

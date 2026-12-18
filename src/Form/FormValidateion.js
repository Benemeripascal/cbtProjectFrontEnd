export const ValidateEmail = (email)=>{
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!email?.trim()){
    return "Email Required";
  }
  if(!emailRegex.test(email)){
    return "Invalide Email Address";
  }

  return "";
}
export const ValidatePassword=(password)=>{
    if(!password?.trim()){
        return "Password Required"
    }
    if(password.length <=8){
        return "password must be at least above 8 charaters";
    }
}
export const comparaPassword =(password, compare)=>{
    if(!compare?.trim()){
        return "Confrim Passwor required";
    }
    if(password !== compare){
        return "Passwords do not match";
    }
}
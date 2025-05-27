
export const loginFormValidate = (input) => {
    const errors = {}
    

    if(!input.username.trim()){
        errors.username = "El username es requerido";
    }else if(!/^[a-zA-Z0-9]+$/.test(input.username)){
        errors.username = "El username solo puede contener letras y numeros"
    }

    if(!input.password.trim()){
        errors.password = "La contraseña es requerida";
    }else if (input.password.length <8){
        errors.password = "La contraseña debe tener al menos 8 caracteres"
    }else if (!/[A-Z]/.test(input.password)){
        errors.password = "La contraseña debe contener al menos una letra mayuscula"
    }else if (!/[0-9]/.test(input.password)){
        errors.password = "La contraseña debe contener al menos un numero"
    }else if (!/[a-z]/.test(input.password)){
        errors.password = "La contraseña debe contener al menos una letra minuscula"
    }

return errors

    }
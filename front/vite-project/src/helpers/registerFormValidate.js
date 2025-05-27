
export const registerFormValidate = (input) => {
    const errors = {}
    
    if(!input.name.trim()){
        errors.name = "El nombre es requerido";
    // eslint-disable-next-line no-misleading-character-class
    } else if(!/^[A-Za-záéíóúÁÉÍÓÚ\s]+$/.test(input.name)){
        errors.name = "El nombre solo puede contener letras y espacios"
    }

    if(!input.email.trim()){
        errors.email = "El correo es requerido";
    } else if(!/^\S+@\S+\.\S+$/.test(input.email)){
        errors.email = "El correo no es valido"
    }

    if (!input.birthdate) {
        errors.birthdate = "La fecha de nacimiento es requerida";
    }else{
        const today = new Date();
        const birthdate = new Date(input.birthdate);
        const age = today.getFullYear() - birthdate.getFullYear();
        if (age<18) errors.birthdate = "El usuario debe ser mayor de 18 años"
    }

    if(!input.nDni.trim()){
        errors.nDni = "El nDni es requerido";
    } else if(!/^\d+$/.test(input.nDni)){
        errors.nDni = "El nDni solo puede contener numeros"
    }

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
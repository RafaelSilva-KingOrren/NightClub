import styles from "./Register.module.css";
import {useFormik} from "formik";
import { registerFormValidate } from "../../helpers/registerFormValidate";
import axios from "axios";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";

export default function Register() {

const formik = useFormik({
    initialValues:{
        name: '',
        email: '',
        birthdate: '',
        nDni: '',
        username: '',
        password: ''
    },
    initialErrors:{
        name: 'se requiere el nombre',
        email: 'se requiere el email',
        birthdate: 'se requiere la fecha de nacimiento',
        nDni: 'se requiere el nDni',    
        username: 'se requiere el username',
        password: 'se requiere el password'
    },
    validate: registerFormValidate,
    onSubmit: (values) => {
        axios.post("http://localhost:3000/users/register", values)
        .then( (res) => {
            if(res.status === 201){
                 Swal.fire({
                    icon:'success',
                    title: 'Usuario registrado con éxito',
                 })
            }
        })
        .catch((error)=>{
            if(error.response.data.error.includes('username')){
                Swal.fire({
                    icon:'error',
                    title: 'El usuario ya existe',
                 })
            }else if(error.response.data.error.includes('nDni')){
                Swal.fire({
                    icon:'error',
                    title: 'El nDni ya existe',
                 })
            }
        })
    }
})

    return (
        <form className={"styles.formContainer"} onSubmit={formik.handleSubmit}>
            <h2 className={"styles.formTitle"}>Regístrate</h2>

            <div className={styles.formGroup}>
            <label className="{styles.formLabel}">Nombre</label>
            <input
                className={styles.formInput}
                type="text"
                name="name"
                placeholder="Ingrese su nombre"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.name}
                />
                {formik.errors.name && formik.errors.name ?(
                    <label className={styles.errorLabel}>{formik.errors.name}</label>
                ) : null}
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Email</label>
                    <input
                        className={styles.formInput}
                        type="text"
                        name="email"
                        placeholder="Ingrese su email"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.email}
                    />
                    {formik.errors.email && formik.errors.email ?(
                        <label className={styles.errorLabel}>{formik.errors.email}</label>
                    ) : null}
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Fecha de nacimiento</label>
                    <input
                        className={styles.formInput}
                        type="date"
                        name="birthdate"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.birthdate}
                    />
                    {formik.errors.birthdate && formik.errors.birthdate ?(
                        <label className={styles.errorLabel}>{formik.errors.birthdate}</label>
                    ) : null}
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.formLabel}>nDni</label>
                    <input
                        className={styles.formInput}
                        type="text"
                        name="nDni"
                        placeholder="Ingrese su nDni"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.nDni}
                    />
                    {formik.errors.nDni && formik.errors.nDni ?(
                        <label className={styles.errorLabel}>{formik.errors.nDni}</label>
                    ) : null}
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Username</label>
                    <input
                        className={styles.formInput}
                        type="text"
                        name="username"
                        placeholder="Crea un username"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.username}
                    />
                    {formik.errors.username && formik.errors.username ?(
                        <label className={styles.errorLabel}>{formik.errors.username}</label>
                    ) : null}
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Password</label>
                    <input
                        className={styles.formInput}
                        type="password"
                        name="password"
                        placeholder="●●●●●"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.password}
                    />
                    {formik.errors.password && formik.errors.password ?(
                        <label className={styles.errorLabel}>{formik.errors.password}</label>
                    ) : null}
                </div>

                <button
                    className={styles.formButton}
                    type="submit"
                    disabled={
                        Object.keys(formik.errors).length > 0 ||
                        !formik.values.name ||
                        !formik.values.email ||
                        !formik.values.birthdate ||
                        !formik.values.nDni ||
                        !formik.values.password||
                        !formik.values.username 
                    }
                >
                    Enviar
                </button>
                <br/>
                <label>¿Ya tienes una cuenta? <Link to={'/login'}>Inicia sesión</Link></label>
        </form>
    )
}
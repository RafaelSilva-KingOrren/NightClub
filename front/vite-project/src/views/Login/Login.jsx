import styles from "./Login.module.css";
import { useFormik } from "formik";
import { loginFormValidate } from "../../helpers/loginFormValidate";
import axios from "axios";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";

export default function Login() {

const formik = useFormik({
    initialValues: {
        username: '',
        password: '',
    },
    initialErrors: {
        username: 'se requiere el username',
        password: 'se requiere el password'
    },
    validate: loginFormValidate,
    onSubmit: (values) => {
        axios.post("http://localhost:3000/users/login", values)
        .then( (res) => {
            if(res.status === 200){
                 localStorage.setItem('user', JSON.stringify(res.data.user))
                 Swal.fire({
                    icon:'success',
                    title: 'Usuario logeado con éxito',
                 })
            }
        })
        .catch((error) => {
            if(error.status === 400)
                Swal.fire({
                    icon:'error',
                    title: '${error.response.data.error}',
                    text: 'Credenciales incorrectas, intente de nuevo',
                 })
        })
    }
})

    return (
        <form className={"styles.formContainer"} onSubmit={formik.handleSubmit}>
                    <h2 className={"styles.formTitle"}>login</h2>

                        <div className={styles.formGroup}>
                            <label className={styles.formLabel}>Username</label>
                            <input
                                className={styles.formInput}
                                type="text"
                                name="username"
                                placeholder="Nombre de usuario"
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
                        <label>
                            ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
                        </label>
                </form>
    )
}
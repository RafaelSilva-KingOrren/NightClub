import styles from "./Login.module.css";
import { useFormik } from "formik";
import { loginFormValidate } from "../../helpers/loginFormValidate";
import axios from "axios";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();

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
            .then((res) => {
                if(res.status === 200){
                    localStorage.setItem('user', JSON.stringify(res.data.user));
                    Swal.fire({
                        icon: 'success',
                        title: 'Usuario logeado con éxito',
                        showConfirmButton: false,
                        timer: 1500
                    }).then(() => {
                        navigate('/');
                        window.location.reload();
                    });
                }
            })
            .catch((error) => {
                const errorMessage = error.response?.data?.error || '';
                let message = 'Credenciales incorrectas';
                
                if (errorMessage.toLowerCase().includes('no existe')) {
                    message = 'El usuario no existe';
                }
                
                Swal.fire({
                    icon: 'error',
                    title: message,
                    showConfirmButton: true,
                    confirmButtonText: 'Intentar de nuevo',
                    background: 'rgba(0, 0, 0, 0.9)',
                    color: '#09ffde',
                    confirmButtonColor: '#00ff9c'
                });
            });
        }
    });

    return (
        <form className={styles.formContainer} onSubmit={formik.handleSubmit}>
            <h2 className={styles.formTitle}>login</h2>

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
                {formik.touched.username && formik.errors.username ? (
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
                {formik.touched.password && formik.errors.password ? (
                    <label className={styles.errorLabel}>{formik.errors.password}</label>
                ) : null}
            </div>

            <button
                className={styles.formButton}
                type="submit"
                disabled={
                    !formik.isValid ||
                    !formik.values.username ||
                    !formik.values.password
                }
            >
                Iniciar Sesión
            </button>
            <div className={styles.registerLink}>
                <span>¿No tienes cuenta?</span>
                <Link to="/register">Regístrate</Link>
            </div>
        </form>
    );
}
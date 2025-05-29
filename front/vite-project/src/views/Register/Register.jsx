import styles from "./Register.module.css";
import {useFormik} from "formik";
import { registerFormValidate } from "../../helpers/registerFormValidate";
import axios from "axios";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues:{
            name: '',
            email: '',
            birthdate: '',
            nDni: '',
            username: '',
            password: ''
        },
        validate: registerFormValidate,
        onSubmit: async (values) => {
            try {
                console.log('Enviando datos:', values); // Para depuración
                const dataToSend = {
                    ...values,
                    nDni: parseInt(values.nDni, 10) // Convert nDni to number
                };
                const response = await axios.post("http://localhost:3000/users/register", dataToSend);
                console.log('Respuesta del servidor:', response); // Para depuración

                if(response.status === 200 || response.status === 201){
                    Swal.fire({
                        icon: 'success',
                        title: 'Usuario registrado con éxito',
                        showConfirmButton: false,
                        timer: 1500
                    }).then(() => {
                        navigate('/login');
                    });
                }
            } catch (error) {
                console.error('Error completo:', error); // Para depuración
                
                const errorMessage = error.response?.data?.error || '';
                
                if(errorMessage.includes('username')){
                    Swal.fire({
                        icon: 'error',
                        title: 'El usuario ya existe',
                        text: errorMessage
                    });
                } else if(errorMessage.includes('nDni')){
                    Swal.fire({
                        icon: 'error',
                        title: 'El DNI ya está registrado',
                        text: 'Este número de DNI ya está asociado a otra cuenta'
                    });
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: 'Error en el registro',
                        text: errorMessage || 'Hubo un error al procesar tu registro. Por favor, intenta nuevamente.',
                        footer: 'Si el problema persiste, contacta al soporte técnico'
                    });
                }
            }
        }
    });

    // Para depuración
    console.log('Valores actuales:', formik.values);
    console.log('Errores actuales:', formik.errors);

    return (
        <form className={styles.formContainer} onSubmit={formik.handleSubmit}>
            <h2 className={styles.formTitle}>Regístrate</h2>

            <div className={styles.formGroup}>
                <label className={styles.formLabel}>Nombre</label>
                <input
                    className={styles.formInput}
                    type="text"
                    name="name"
                    placeholder="Ingrese su nombre"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.name}
                />
                {formik.touched.name && formik.errors.name ? (
                    <label className={styles.errorLabel}>{formik.errors.name}</label>
                ) : null}
            </div>

            <div className={styles.formGroup}>
                <label className={styles.formLabel}>Email</label>
                <input
                    className={styles.formInput}
                    type="email"
                    name="email"
                    placeholder="Ingrese su email"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.email}
                />
                {formik.touched.email && formik.errors.email ? (
                    <label className={styles.errorLabel}>{formik.errors.email}</label>
                ) : null}
            </div>

            <div className={styles.formGroup}>
                <label className={styles.formLabel}>Fecha de nacimiento</label>
                <input
                    className={styles.formInput}
                    type="date"
                    name="birthdate"
                    max={new Date(new Date().setFullYear(new Date().getFullYear() - 18)).toISOString().split('T')[0]}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.birthdate}
                />
                {formik.touched.birthdate && formik.errors.birthdate ? (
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
                {formik.touched.nDni && formik.errors.nDni ? (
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
                className="button-gas"
                type="submit"
                disabled={!formik.isValid || formik.isSubmitting}
            >
                {formik.isSubmitting ? 'Registrando...' : 'Registrarse'}
            </button>
            <div className={styles.loginLink}>
                <span>¿Ya tienes una cuenta?</span>
                <Link to="/login">Iniciar Sesión</Link>
            </div>
        </form>
    );
}
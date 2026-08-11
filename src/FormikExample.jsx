import { Formik,Form,Field,ErrorMessage } from "formik";
import React,{useState} from "react";
import * as Yup from 'yup';

const FormikExample = () =>{
    const [ini,setIni] = useState({
        name:'',
        password:''
    })
    const [list,setlist] = useState([])
    const handlesubmit = (values,{resetForm}) =>{
        // console.log(values);
        setlist([...list,values])
        resetForm()
    }
    return (
        <div>
            <Formik  initialValues={ini} 
            validationSchema={Yup.object({
                name:Yup.string()
                .required("enter your namr first"),
                password:Yup.string()
                .required("enter passWord")
            })}
            onSubmit={handlesubmit}>
                <Form>
                    <Field name='name'></Field>
                    <ErrorMessage name="name"></ErrorMessage>
                    <br /><br />
                    <Field name='password' type='password'></Field>
                    <ErrorMessage name="password"></ErrorMessage>
                    <br /><br />
                    <button type="submit">Submit</button>
                </Form>
            </Formik>
            <table border={1}>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Password</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        list.map((item,index) =>{
                            return(
                                <tr key={index}>
                                    <td>{item.name}</td>
                                    <td>{item.password}</td>
                                </tr>
                            )
                        
                        })
                    }
                </tbody>
            </table>
        </div>
    );

}
export default FormikExample;
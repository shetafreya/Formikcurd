import { Formik, useFormik } from 'formik';
import * as Yup from 'yup';
import React,{useState} from 'react'
const Useformik = () =>{
    const [ini,setIni] = useState({
        name:'',
        surname:''
    })
    const [data,setdata] = useState([]);
    const [editIndex, setEditIndex] = useState(null);

     const f = useFormik({
        initialValues:ini,
        validationSchema:Yup.object({
            name:Yup.string()
            .required("enter yuor name first"),
            surname:Yup.string()
            .required("enter your surname first")
            // validationschema and yup import kriyu chhe validation mate kem ke data to story 
            // thay chhe jayare sumbimt par clik kro but filed khali rakhi ne submit par click 
            // kcroye tare null data store thay chhe te rokva mate aa kariyu chhe
        }),
       onSubmit: (values) => {
        if (editIndex !== null) {
             const updatedData = [...data];
             updatedData[editIndex] = values;
             setdata(updatedData);
             setEditIndex(null);
        } else {
             setdata([...data, values]);
        }
         f.resetForm(); // reset values after submit
        }

     })
    const Deletedata = (index) => {
        let copy = [...data]
        copy.splice(index,1)
        setdata(copy)
       
    };
    const updatedata = (index) => {
        const selected = data[index];
        f.setValues({
            name: selected.name,
            surname: selected.surname
        });
         setEditIndex(index);
    }
    //  f.handleReset() never use outside of funsctions
    return(
        <div>
            <form action="" onSubmit={f.handleSubmit}>
                <input type="text" name="name" id="name" value={f.values.name} onChange={f.handleChange} />
                {
                        // f.touched.name && f.errors.name ? alert(f.errors.name) :''
                        f.touched.name && f.errors.name ? <p>{f.errors.name}</p> :''
                        // touched ae kayword chhe je lkhvo jaruri chhe
                }
                <br></br>
                <input type="text" name="surname" id="surname" value={f.values.surname} onChange={f.handleChange}/>
                {
                    f.touched.surname && f.errors.surname ? <p>{f.errors.surname}</p> : ''
                }
                <br /><br />
                <button type='submit'>Submit</button>
                <table border={1}>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Surname</th>
                            <th>Delete</th>
                            <th>Update</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data.map((item,index) => {
                              return(
                                  <tr key={index}>
                                    <td>{item.name}</td>
                                    <td>{item.surname}</td>
                                    <td><button type="button" onClick={() => Deletedata(index)}>Delete</button></td>
                                    <td><button type='button' onClick={() => updatedata(index)}>Update</button></td>
                                </tr>
                              )
                            })

                        }
                    </tbody>
                </table>

            </form>
        </div>
    );
}
export default Useformik
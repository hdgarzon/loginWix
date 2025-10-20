// Librarys
import * as yup from "yup";

// Define schema
const schema = yup.object().shape({
  email: yup.string().required("Required email"),
  password: yup.string().required("Required password"),
});

export default schema;

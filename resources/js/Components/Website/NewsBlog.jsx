import { Head, Link } from "@inertiajs/react";
import "./NewsBlog.scss";
import ContactForm from "./ContactForm";


export default function NewsBlog() {


  return (
    <div className="container ">
      <div className="mx-auto mt-10 px-3">
      <ContactForm></ContactForm>
      </div>
    </div>
  );
}

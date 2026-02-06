export default function Footer(props) {
    return(
       <footer>
        <p>&#169;{props.year[2]} My React App. All rights reserved {props.company.name}</p>
       </footer>
    )
}
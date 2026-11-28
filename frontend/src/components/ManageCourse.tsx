import { Link } from "react-router-dom";

type ManageCourseProps = {
  id: number;
  title: string;
  dateAdded: string;
};

function ManageCourse({ id, title, dateAdded }: ManageCourseProps) {
  const addedOn = new Date(dateAdded).toLocaleDateString("en-GB");

  return (
    <tr>
      <td className="table-cell">
        <Link className="course-link" to={"/courses/" + id}>
          {title}
        </Link>
      </td>
      <td className="table-cell">{addedOn}</td>
      <td className="table-cell">
        <Link className="row-button" to={"/courses/" + id + "/edit"}>
          Edit
        </Link>
        <Link className="row-button" to={"/courses/" + id + "/delete"}>
          Delete
        </Link>
      </td>
    </tr>
  );
}

export default ManageCourse;
import { useMemo, useState, type ChangeEvent } from "react";
import users from "./data/users";

type User = (typeof users)[number];

export default function DataTable() {
  const [message, setMessage] = useState("Data Table");
  const [pageSize, setPageSize] = useState(5);
  const [page, setPage] = useState(0);
  const [sortOrder, setSortOrder] = useState<"ASC" | "DESC">("ASC");
  const [sortKey, setSortKey] = useState<keyof User>("id");

  const { renderedUsersList, totalPages } = useMemo(() => {
    const offSet = page * pageSize;
    const limit = offSet + pageSize;
    const totalPages = Math.ceil(users.length / pageSize);

    if (sortOrder === "ASC") {
      users.sort((a, b) => {
        switch (sortKey) {
          case "id":
          case "age":
            return a[sortKey] - b[sortKey];

          default:
            return String(a[sortKey]).localeCompare(String(b[sortKey]));
        }
      });
    } else {
      users.sort((a, b) => {
        switch (sortKey) {
          case "id":
          case "age":
            return b[sortKey] - a[sortKey];

          default:
            return String(b[sortKey]).localeCompare(String(a[sortKey]));
        }
      });
    }

    const renderedUsersList = users.slice(offSet, limit);

    return {
      renderedUsersList,
      totalPages,
    };
  }, [pageSize, page, sortKey, sortOrder]);

  const handleOnSelectPageSize = (event: ChangeEvent<HTMLSelectElement>) => {
    setPageSize(Number(event.target.value));
    setPage(0);
  };

  const handleOnPrev = () => {
    setPage((prevPage) => {
      if (prevPage > 0) {
        return prevPage - 1;
      }

      return prevPage;
    });
  };

  const handleOnNext = () => {
    setPage((prevPage) => {
      if (prevPage < totalPages - 1) {
        return prevPage + 1;
      }
      return prevPage;
    });
  };

  const handleOnSort = (key: keyof User) => {
    setSortOrder((prev) => (prev === "ASC" ? "DESC" : "ASC"));
    setSortKey(key);
    setPage(0);
  };

  return (
    <div style={{ width: "100%" }}>
      <div style={{ width: "100%" }}>
        <h1>{message}</h1>
        <table>
          <thead>
            <tr>
              {[
                { label: "ID", key: "id" },
                { label: "Name", key: "name" },
                { label: "Age", key: "age" },
                { label: "Occupation", key: "occupation" },
              ].map(({ label, key }) => (
                <th
                  style={{ cursor: "pointer" }}
                  key={key}
                  onClick={() => handleOnSort(key as keyof User)}
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {renderedUsersList.map(({ id, name, age, occupation }) => (
              <tr key={id}>
                <td>{id}</td>
                <td>{name}</td>
                <td>{age}</td>
                <td>{occupation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <hr />
      <div style={{ display: "flex", gap: "6px", width: "100%" }}>
        <select
          name="render-limit"
          id="render-limit-select"
          value={pageSize}
          onChange={handleOnSelectPageSize}
        >
          <option value={5}>Show 5</option>
          <option value={10}>Show 10</option>
          <option value={20}>Show 20</option>
        </select>
        <button onClick={handleOnPrev} disabled={page === 0}>
          prev
        </button>
        <p>
          Page {page + 1} or {totalPages}
        </p>
        <button onClick={handleOnNext} disabled={page >= totalPages - 1}>
          next
        </button>
      </div>
    </div>
  );
}

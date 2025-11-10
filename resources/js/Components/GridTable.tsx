import { AgGridReact } from "ag-grid-react"; // React Data Grid Component
import "ag-grid-community/styles/ag-grid.css"; // Mandatory CSS required by the Data Grid
import "ag-grid-community/styles/ag-theme-quartz.css";
import { Input } from "@/Components/ui/input";
import { useState } from "react";

export default function GridTable({ columnDefs, rowData }) {
    // const [filteredData, setFilteredData] = useState(rowData);
    const pagination = true;
    const paginationPageSize = 50;
    const paginationPageSizeSelector = [50, 100, 200];

    return (
        <div className="h-full">
            <div className="ag-theme-quartz" style={{ height: "100%", width: "100%" }}>
                <AgGridReact
                    pagination={pagination}
                    paginationPageSize={paginationPageSize}
                    paginationPageSizeSelector={paginationPageSizeSelector}
                    columnDefs={columnDefs}
                    rowData={rowData}
                />
            </div>
        </div>
    );
}

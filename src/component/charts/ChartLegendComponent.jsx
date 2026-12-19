export const ChartLegendComponent = (props) => {
    const { payload } = props;
    return (
      <div className="d-flex justify-content-end">
        {payload.map((entry, index) => (
          <>
            <span className="text mx-2" key={`item-${index}`}>
              Currently displayed with the chart{" "}
              <span className="bold">{entry.value}</span>.
            </span>
          </>
        ))}
      </div>
    );
  };
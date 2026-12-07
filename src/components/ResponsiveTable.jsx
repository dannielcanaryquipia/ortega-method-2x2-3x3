import { VStack } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";
import { Table } from "@astryxdesign/core/Table";

// Table on wide screens; stacked rows on phones (see .rt-wide / .rt-narrow in index.css).
export default function ResponsiveTable({ data, columns, idKey }) {
  const [first, ...rest] = columns;
  const cell = (c, r) => (c.renderCell ? c.renderCell(r) : <Text type="body">{r[c.key]}</Text>);
  return (
    <>
      <VStack className="rt-wide">
        <Table data={data} columns={columns} idKey={idKey} verticalAlign="top" />
      </VStack>
      <VStack gap={3} className="rt-narrow">
        {data.map((r) => (
          <VStack key={r[idKey]} gap={1} className="rt-row">
            <Text weight="bold">{first.header}: {r[first.key]}</Text>
            {rest.map((c) => (
              <VStack key={c.key} gap={0}>
                <Text type="supporting" color="secondary">{c.header}</Text>
                {cell(c, r)}
              </VStack>
            ))}
          </VStack>
        ))}
      </VStack>
    </>
  );
}

import { Fragment, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";

type Props = Omit<HTMLAttributes<HTMLHeadingElement>, "children"> & {
  text: string;
  last?: boolean;
  children?: ReactNode;
};

export default function SplitTitle({ text, last, children, ...props }: Props) {
  const words = text.split(/\s+/).filter(Boolean);
  let index = 0;
  return (
    <h1 {...props}>
      {words.map((word, w) => {
        const isLast = w === words.length - 1;
        return (
          <Fragment key={w}>
            <span className={"bdt-word" + (isLast && last ? " bdt-last" : "")}>
              {[...word].map((ch) => {
                const i = index++;
                return (
                  <span key={i} className="bdt-ch" style={{ "--i": i } as CSSProperties}>
                    {ch}
                  </span>
                );
              })}
              {isLast && <span className="bdt-dot" aria-hidden="true" />}
            </span>{" "}
          </Fragment>
        );
      })}
      {children}
    </h1>
  );
}

import { describe, expect, it } from "vitest";
import { prepareSource, readReply } from "@/lib/run-compiled";

describe("C, C++ and Java runs", () => {
  it("lets a public Java class compile", () => {
    expect(prepareSource("java", "public class Main {\n  public static void main(String[] a) {}\n}")).toBe(
      "class Main {\n  public static void main(String[] a) {}\n}",
    );
    expect(prepareSource("cpp", "public class X")).toBe("public class X");
  });
  it("tells success, compile errors and killed programs apart", () => {
    expect(readReply({ status: "0", program_output: "5\n" })).toMatchObject({ ok: true, output: "5" });
    expect(readReply({ status: "1", compiler_error: "prog.cc:1: error" })).toMatchObject({ ok: false, error: "prog.cc:1: error" });
    expect(readReply({ signal: "Killed" }).ok).toBe(false);
  });
});

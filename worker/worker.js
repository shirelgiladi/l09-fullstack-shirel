const menu = new Map([
  ["1", { name: "סלט ירקות", nuts: false }],
  ["2", { name: "עוף בשקדים", nuts: true }],
  ["3", { name: "מרק עדשים", nuts: false }],
]);

export default {
  async fetch(request) {
    const dish = menu.get(new URL(request.url).searchParams.get("dish"));
    const headers = { "Access-Control-Allow-Origin": "*" };

    if (!dish) {
      return Response.json(
        { error: "המנה לא נמצאה בתפריט." },
        { status: 404, headers },
      );
    }

    return Response.json(
      {
        name: dish.name,
        nuts: dish.nuts,
        answer: dish.nuts
          ? `במטבח שלנו, המנה ״${dish.name}״ מכילה אגוזים.`
          : `במטבח שלנו, המתכון של ״${dish.name}״ אינו כולל אגוזים.`,
      },
      { headers },
    );
  },
};

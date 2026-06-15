import { useCallback, useMemo } from "react";
import { generateCalendarItem } from "../../../utils/calendar";
import dayjs, { Dayjs } from "dayjs";
import { MONTH_NAME } from ".";
import { cn } from "../../../utils/cn";

const WEEKDAYS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
type CalendarPopupType = {
  current: Dayjs;
  setCurrent: (fun: (prev: Dayjs) => { close: boolean; date: Dayjs }) => void;
  min?: Dayjs;
  max?: Dayjs;
};

export function CalendarPopup({
  current,
  setCurrent,
  min,
  max,
}: CalendarPopupType) {
  const calendar = useMemo(() => {
    const calendar = generateCalendarItem(
      current.month() + 1,
      current.year(),
      0,
    );
    return [...calendar];
  }, [current]);

  const { month, date, year } = {
    month: current.month(),
    date: current.date(),
    year: current.year(),
  };

  const yearUp = useCallback(() => {
    setCurrent((prev) => {
      const news = prev.add(1, "year");
      if (max && max.isBefore(news, "date")) return { close: false, date: max };
      return { close: false, date: news };
    });
  }, [setCurrent]);

  const yearDown = useCallback(() => {
    setCurrent((prev) => {
      const news = prev.add(-1, "year");
      if (min && min.isAfter(news, "date"))
        return {
          close: false,
          date: min,
        };
      return { close: false, date: news };
    });
  }, [setCurrent]);

  const monthUp = useCallback(() => {
    setCurrent((prev) => {
      const news = prev.add(1, "month");
      if (max && max.isBefore(news, "date")) return { close: false, date: max };
      return { close: false, date: news };
    });
  }, [setCurrent]);

  const monthDown = useCallback(() => {
    setCurrent((prev) => {
      const news = prev.add(-1, "month");
      if (min && min.isAfter(news, "date")) {
        return { close: false, date: min };
      }
      return { close: false, date: news };
    });
  }, [setCurrent]);

  const inBetween = useCallback(
    (day: Dayjs) => {
      if (min && day.isBefore(min)) return true;
      if (max && day.isAfter(max)) return true;
      return false;
    },
    [min, max],
  );

  return (
    <div className="p-2 rounded-lg border border-gray-200 grid grid-cols-7 gap-1 shadow-2xl text-xs bg-white">
      <div className="col-span-7 grid grid-cols-[repeat(2,2rem)_1fr_repeat(2,2rem)] gap-x-2">
        <button
          onClick={() => yearDown()}
          className="size-8 rounded-sm bg-white border-grey-200 border hover:bg-grey-100 hover:cursor-pointer"
          type="button"
        >
          &lt;&lt;
        </button>
        <button
          onClick={() => monthDown()}
          className="size-8 rounded-sm bg-white border-grey-200 border hover:bg-grey-100 hover:cursor-pointer"
          type="button"
        >
          &lt;
        </button>
        <div className="w-full rounded-sm bg-white border-grey-200 border text-center leading-8">
          {MONTH_NAME[month]} {year}
        </div>
        <button
          onClick={() => monthUp()}
          className="size-8 rounded-sm bg-white border-grey-200 border hover:bg-grey-100 hover:cursor-pointer"
          type="button"
        >
          &gt;
        </button>
        <button
          onClick={() => yearUp()}
          className="size-8 rounded-sm bg-white border-grey-200 border hover:bg-grey-100 hover:cursor-pointer"
          type="button"
        >
          &gt;&gt;
        </button>
      </div>

      {WEEKDAYS.map((day, index) => {
        return (
          <div
            key={index}
            className="text-center rounded-sm bg-white border-grey-200 border px-2 py-2 font-bold"
          >
            {day}
          </div>
        );
      })}
      {calendar.map((day, index) => {
        return (
          <button
            key={index}
            className={cn(
              "text-center rounded-sm bg-white border-grey-200 border hover:not-disabled:bg-grey-100 hover:cursor-pointer disabled:cursor-default py-2 disabled:text-gray-200",
              !day.main && "text-black/40",

              day.month == month + 1 &&
                day.day == date &&
                "text-secondary-default",
            )}
            onClick={() => {
              const newDate = dayjs(new Date(day.year, day.month - 1, day.day));
              setCurrent(() => ({ date: newDate, close: true }));
            }}
            disabled={inBetween(
              dayjs(new Date(day.year, day.month - 1, day.day)),
            )}
          >
            {day.day.toString().padStart(2, "0")}
          </button>
        );
      })}
    </div>
  );
}

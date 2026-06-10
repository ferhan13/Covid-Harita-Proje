import { render, screen } from "@testing-library/react";
import Detail from "../pages/Detail";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import covidReducer from "../redux/covidSlice";
import { BrowserRouter } from "react-router-dom";
import { exa_data } from "../constants";

const renderWithStore = (preloadedState) => {
  const store = configureStore({
    reducer: { covid: covidReducer },
    preloadedState,
  });

  return render(
    <BrowserRouter>
      <Provider store={store}>
        <Detail />
      </Provider>
    </BrowserRouter>
  );
};

/* =========================
   LOADING TEST
========================= */
it("yüklenme durumunda loader ekrana basılır", () => {
  renderWithStore({
    covid: {
      isLoading: true,
      error: null,
      data: null,
    },
  });

  const loaders = screen.getAllByTestId("card-loader");
  expect(loaders.length).toBeGreaterThan(0);
});

/* =========================
   ERROR TEST
========================= */
it("hata gelme durumunda error bileşeni ekrana basılır", () => {
  renderWithStore({
    covid: {
      isLoading: false,
      error: "404 content not found",
      data: null,
    },
  });

  expect(
    screen.getByText("404 content not found")
  ).toBeInTheDocument();
});

/* =========================
   DATA TEST
========================= */
it("veri gelme durumunda ülke adı, bayrak ve kartlar ekrana basılır", () => {
  renderWithStore({
    covid: {
      isLoading: false,
      error: null,
      data: exa_data,
    },
  });

  // ülke adı
  expect(screen.getByText("Turkiye")).toBeInTheDocument();

  // bayrak
  const img = screen.getByRole("img");
  expect(img).toHaveAttribute(
    "src",
    exa_data.country.flags.png
  );

  // SADECE UI'DA GÖRÜNEN ALANLAR
  const visibleFields = ["iso", "name", "lat", "long"];

  visibleFields.forEach((key) => {
    // label
    expect(
      screen.getByText(key)
    ).toBeInTheDocument();

    const value = exa_data.covid[key];

    // boş değerleri test etme
    if (value === "" || value === null) return;

    // value
    expect(
      screen.getAllByText(String(value)).length
    ).toBeGreaterThan(0);
  });
});


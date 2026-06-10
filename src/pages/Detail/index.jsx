
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import getData from "../../redux/actions";
import Loader from "../../components/Loader";
import Error from "../../components/Error";
import InfoCard from "./InfoCard";

const Detail = () => {
  const { data, error, isLoading } = useSelector(
    (store) => store.covid
  );

  const [params] = useSearchParams();
  const code = params.get("code");
  const query = params.get("q");

  const dispatch = useDispatch();

  useEffect(() => {
  if (!code && !query) return;
  dispatch(getData({ code, query }));
}, [dispatch, code, query]);
  const covidArr = Object.entries(data?.covid || {});

  return (
    <div className="min-h-[calc(100vh-74px)] grid place-items-center p-6">
      <div className="min-h-[80vh] bg-white p-8 rounded-lg shadow-lg max-w-3xl w-full">

        <div className="flex justify-between items-center">
          <Link
            to="/"
            className="bg-gray-700 py-2 px-3 rounded-md text-white hover:bg-gray-800"
          >
            Geri
          </Link>

          <div className="text-gray-900">
            {isLoading ? (
              <Loader type="header" />
            ) : (
              data && (
                <>
                  <img
                    className="w-16 rounded-md"
                    src={data.country.flags.png}
                    alt={data.country.flags.alt}
                  />
                  <h1 className="text-lg font-bold">
                    {data.country.altSpellings[1]}
                  </h1>
                </>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
          {isLoading ? (
            <Loader />
          ) : error ? (
            <Error 
            info={error}
            retry={() => dispatch(getData({ code, query }))}
            />
          ) : (
            covidArr.map((item, key) => (
              <InfoCard key={key} item={item} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Detail;

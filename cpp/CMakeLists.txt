cmake_minimum_required(VERSION 3.16)
project(CairoBitesPatterns CXX)
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
add_executable(cairo_bites_patterns cairo_bites_patterns.cpp)
target_link_options(cairo_bites_patterns PRIVATE
  "--bind"
  "-sMODULARIZE=1"
  "-sEXPORT_NAME=createCairoBitesModule"
  "-sENVIRONMENT=web"
  "-sALLOW_MEMORY_GROWTH=1"
  "-sFILESYSTEM=0"
)
set_target_properties(cairo_bites_patterns PROPERTIES SUFFIX ".js")

# Build stage
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY Dau2/Dau2.csproj Dau2/
RUN dotnet restore Dau2/Dau2.csproj

COPY . .
WORKDIR /src/Dau2
RUN dotnet publish Dau2.csproj -c Release -o /app/publish

# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 8080
ENTRYPOINT ["dotnet", "Dau2.dll"]

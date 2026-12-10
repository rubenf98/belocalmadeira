import React from "react";
import styled from "styled-components";
import {
    containerCommonStyle,
    phoneButtonStyle,
    secundaryButtonStyle,
    Title,
} from "./Form/styles";
import { connect } from "react-redux";
import { dimensions } from "../../helper";

const Subtitle = styled.p`
    color: inherit;
    text-align: center;
    margin: 0px auto;
    margin-bottom: 60px;
    width: 40%;
    text-transform: capitalize;
    font-size: clamp(16px, 2vw, 20px);
    line-height: 100%;
    font-weight: lighter;

    @media (max-width: ${dimensions.lg}) {
        width: 60%;
    }

    @media (max-width: ${dimensions.md}) {
        width: 100%;
        margin-bottom: 0px;
    }

    span {
        color: ${({ theme }) => theme.primary};
    }
`;

const Header = styled.section`
    ${containerCommonStyle}
    margin-top: 120px;
    margin-bottom: 80px;
    display: flex;
    align-items: center;
    width: 100%;

    .main-image {
        width: 50%;
        object-fit: contain;
    }

    @media (max-width: ${dimensions.custom}) {
        flex-direction: column;
        gap: 40px;
        margin-top: 80px;
        margin-bottom: 50px;

        .main-image {
            width: 100%;
            max-width: 600px;
        }
    }
`;

const Information = styled.div`
    width: 50%;
    padding-right: 50px;
    box-sizing: border-box;

    @media (max-width: ${dimensions.custom}) {
        padding-right: 20px;
        width: 100%;
    }

    p,
    li {
        font-weight: 300;
        text-align: justify;
        font-size: clamp(16px, 2vw, 18px);
    }

    h2 {
        /* font-size: clamp(28px, 4vw, 50px); */
        font-weight: bold;
        line-height: 130%;
        font-size: clamp(24px, 4vw, 64px);
        font-family: "Russo One", sans-serif;
        color: ${({ theme }) => theme.primary};

        span {
            border-radius: 20px;
            padding: 10px 15px;
            box-sizing: border-box;
            background-color: #feda0c;
        }
    }

    @media (max-width: ${dimensions.md}) {
        h2 {
            span {
                padding: 5px 10px;
            }
        }
    }

    .button-container {
        display: flex;
        align-items: center;
        gap: 20px;

        .action-button {
            ${secundaryButtonStyle}
        }

        .phone-button {
            ${phoneButtonStyle}
        }
    }
`;

const PartnersContainer = styled.section`
    ${containerCommonStyle}
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 30px;
    margin: 40px auto 100px;

    @media (max-width: ${dimensions.lg}) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media (max-width: ${dimensions.md}) {
        grid-template-columns: 1fr;
        gap: 20px;
        margin-bottom: 60px;
    }
`;

const PartnerCard = styled.article`
    display: flex;
    flex-direction: column;
    border-radius: 20px;
    overflow: hidden;
    border: 1px solid #e5e5e5;
    background-color: #fff;
    transition:
        box-shadow 0.3s ease,
        transform 0.3s ease;

    &:hover {
        transform: translateY(-5px);
        box-shadow: 0px 10px 30px rgba(0, 0, 0, 0.08);
    }

    .image-container {
        width: 100%;
        height: 230px;
        overflow: hidden;

        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.4s ease;
        }
    }

    &:hover .image-container img {
        transform: scale(1.05);
    }

    .partner-information {
        padding: 25px;
        display: flex;
        flex-direction: column;
        flex: 1;

        h3 {
            font-size: clamp(20px, 2vw, 25px);
            font-weight: bold;
            color: ${({ theme }) => theme.primary};
            margin: 0px 0px 5px;
        }

        h4 {
            font-size: 16px;
            font-weight: lighter;
            opacity: 0.8;
            margin: 0px 0px 15px;
        }

        p {
            font-size: 16px;
            font-weight: 300;
            line-height: 150%;
            margin: 0px 0px 25px;
        }

        a {
            display: flex;
            align-items: center;
            gap: 7px;
            width: fit-content;
            margin-top: auto;
            color: ${({ theme }) => theme.primary};
            font-size: 16px;
            font-weight: 600;
            text-decoration: none;

            .icon {
                font-size: 22px;
                transition: transform 0.2s ease;
            }

            &:hover {
                .text {
                    text-decoration: underline;
                }

                .icon {
                    transform: translate(3px, -3px);
                    text-decoration: none;
                }
            }
        }
    }

    @media (max-width: ${dimensions.md}) {
        .image-container {
            height: 200px;
        }

        .partner-information {
            padding: 20px;
        }
    }
`;

function Partners(props) {
    const { text } = require("../../assets/" + props.language + "/partners");

    return (
        <div>
            <Header>
                <Information>
                    <h2>{text.title}</h2>

                    <p>{text.description}</p>

                    <div className="button-container">
                        <a
                            href="mailto:belocalmadeira@gmail.com?subject=Be%20Local%20Madeira%20Partnership%20Inquiry&body=Hello%20Be%20Local%20Madeira%20Team%2C%0A%0AI%20would%20like%20to%20explore%20a%20potential%20partnership%20with%20Be%20Local%20Madeira.%0A%0AName%3A%20%0ABusiness%20%2F%20Organization%3A%20%0AWebsite%20%2F%20Social%20Media%3A%20%0APhone%20Number%3A%20%0A%0AAbout%20our%20business%3A%0A%0AProposed%20collaboration%3A%0A%0AI%20look%20forward%20to%20hearing%20from%20you.%0A%0ABest%20regards"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <button className="action-button">
                                <div className="circle" /> {text.button}
                            </button>
                        </a>
                    </div>
                </Information>
                <img className="main-image" src="/images/partners.png" alt="" />
            </Header>
            <Title style={{ marginBottom: "15px" }} center>
                {text.partners.title}
            </Title>
            <Subtitle>{text.partners.subtitle}</Subtitle>

            <PartnersContainer>
                {text.partners.list.map((partner) => (
                    <PartnerCard key={partner.id}>
                        <div className="image-container">
                            <img
                                src={partner.image}
                                alt={partner.title}
                                loading="lazy"
                            />
                        </div>

                        <div className="partner-information">
                            <h3>{partner.title}</h3>
                            <h4>{partner.subtitle}</h4>

                            <p>{partner.description}</p>

                            <a
                                href={partner.url}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <span className="text">
                                    {partner.urlSentence}
                                </span>

                                <span className="icon">↗</span>
                            </a>
                        </div>
                    </PartnerCard>
                ))}
            </PartnersContainer>
        </div>
    );
}

const mapStateToProps = (state) => {
    return {
        language: state.application.language,
    };
};

export default connect(mapStateToProps, null)(Partners);
